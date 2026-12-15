Regular expressions are a small language for describing patterns in text. With them you can check that an input looks like a date, pull every URL out of a log file, or rename variables across a codebase in one search-and-replace. They have a reputation for being unreadable, but nearly every pattern you will write in practice is built from the dozen or so pieces on this page.

This cheat sheet uses **JavaScript** syntax, the flavour used in browsers, Node.js, and most editors' search boxes. Every example below was tested, and you can paste any of them into the [Regex Tester](/tools/regex-tester) to see the matches and capture groups highlighted live.

## Characters and character classes

| Pattern | Matches | Example |
|---|---|---|
| `abc` | The literal text "abc" | `cat` matches "cat" in "concat" |
| `.` | Any character except a line break | `1.5` matches "1.5" **and** "1x5" |
| `\.` | A literal dot (escaped) | `1\.5` matches only "1.5" |
| `\d` | A digit, 0–9 | `\d\d` matches "42" |
| `\w` | A "word" character: A–Z, a–z, 0–9, `_` | `\w+` matches "user_1" |
| `\s` | Whitespace: space, tab, line break | `a\sb` matches "a b" |
| `\D` `\W` `\S` | The opposite of `\d`, `\w`, `\s` | `\S+` matches "hello" |
| `[abc]` | One of a, b or c | `gr[ae]y` matches "gray" and "grey" |
| `[a-z]` | One character in a range | `[A-Z]` matches a capital letter |
| `[^abc]` | Any character **except** a, b, c | `[^\s@]` matches anything but whitespace and "@" |

Characters that have special meaning (`. * + ? ^ $ ( ) [ ] { } | \ /`) must be escaped with a backslash when you mean them literally. Forgetting to escape the dot is the most common regex bug: `example.com` also matches "exampleXcom".

## Quantifiers: how many times

| Pattern | Meaning |
|---|---|
| `a?` | Zero or one "a" (optional) |
| `a*` | Zero or more |
| `a+` | One or more |
| `a{3}` | Exactly 3 |
| `a{2,4}` | Between 2 and 4 |
| `a{2,}` | 2 or more |

`colou?r` matches both "color" and "colour", because the `u` is optional.

### Greedy vs lazy

Quantifiers are **greedy** by default: they match as much as possible. Add `?` after a quantifier to make it **lazy**, so it matches as little as possible.

```
Text:     <b>bold</b>
/<.+>/    → "<b>bold</b>"   (greedy: runs to the last ">")
/<.+?>/   → "<b>"           (lazy: stops at the first ">")
```

If a pattern is "matching too much", a lazy quantifier, or a negated class like `<[^>]+>`, is usually the fix.

## Anchors and boundaries

| Pattern | Matches at |
|---|---|
| `^` | Start of the string (or of each line with the `m` flag) |
| `$` | End of the string (or of each line with `m`) |
| `\b` | A word boundary, between a `\w` and a non-`\w` character |
| `\B` | Anywhere that is *not* a word boundary |

Anchors matter most for **validation**. `\d{4}` finds four digits *somewhere* in "abc12345", but `^\d{4}$` only accepts a string that is exactly four digits. A validation pattern without `^` and `$` is almost always a bug.

`\bcat\b` finds "cat" as a whole word: it matches in "cat." but not in "concat".

## Groups and alternation

| Pattern | Meaning |
|---|---|
| `(abc)` | Capturing group: matches "abc" and remembers it as `$1` |
| `(?:abc)` | Non-capturing group: groups without remembering |
| `(?<year>\d{4})` | Named group, available as `match.groups.year` |
| `a\|b` | "a" **or** "b" |
| `\1` | Back-reference: the same text that group 1 matched |

Groups do two jobs. They apply a quantifier to several characters, as in `(ha)+`, and they let you extract parts of a match. In a replacement string, `$1`, `$2` and so on insert the captured text:

```js
"2026-12-15".replace(/(\d{4})-(\d{2})-(\d{2})/, "$3/$2/$1")
// → "15/12/2026"
```

Alternation has the lowest precedence of anything in a regex. `^cat|dog$` means "`^cat`" or "`dog$`", not "cat or dog, anchored at both ends". Write `^(?:cat|dog)$` for that.

## Lookarounds

Lookarounds check what comes before or after a position **without including it in the match**.

| Pattern | Name | Example |
|---|---|---|
| `x(?=y)` | Positive lookahead | `\d+(?= dollars)` matches "100" in "costs 100 dollars" |
| `x(?!y)` | Negative lookahead | `\d+(?!%)` matches numbers not followed by "%" |
| `(?<=y)x` | Positive lookbehind | `(?<=\$)\d+` matches "50" in "$50" |
| `(?<!y)x` | Negative lookbehind | `(?<!\$)\b\d+` matches "75" but not "50" in "$50 or 75" |

The classic use is password rules, where each lookahead checks one requirement from the start of the string:

```
^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$
```

This requires a lowercase letter, an uppercase letter, a digit, and at least 8 characters. It accepts "Passw0rdX" and rejects "password1", which has no capital letter.

## Flags

| Flag | Name | Effect |
|---|---|---|
| `g` | Global | Find all matches, not just the first |
| `i` | Ignore case | `/abc/i` matches "ABC" |
| `m` | Multiline | `^` and `$` match at every line start and end |
| `s` | Dot-all | `.` also matches line breaks |
| `u` | Unicode | Enables `\p{...}` classes and treats emoji correctly |
| `y` | Sticky | Match only at exactly `lastIndex` |
| `d` | Indices | Report start and end positions of groups |

Two flags surprise people:

- **`\w` is ASCII-only** unless you use Unicode property escapes. `^\w+$` rejects "café". Use `^\p{L}+$` with the `u` flag to match letters in any language.
- **`g` makes `test()` stateful.** A global regex remembers `lastIndex` between calls, so `re.test("a")` can return `true` and then `false` on the same input. Do not use the `g` flag on a regex you only call `.test()` on.

## Tested patterns for common tasks

These patterns are deliberately practical rather than exhaustive. They accept what real users type and reject obvious mistakes.

### Email address (sanity check)

```
^[^\s@]+@[^\s@]+\.[^\s@]+$
```

Matches "ada@example.com" and rejects "ada@example". The full email grammar (RFC 5322) is far too complex for a regex. Use this pattern to catch typos, then confirm the address by sending an email to it.

### Date in YYYY-MM-DD format

```
^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$
```

Accepts "2026-12-15" and rejects month 13. It does *not* know that February has no 31st day. Check real calendar validity in code after the regex passes.

### Hex color

```
^#?([0-9a-f]{3}|[0-9a-f]{6})$     (with the i flag)
```

Matches "#3B82F6", "3b82f6" and "#fff".

### IPv4 address

```
^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$
```

Accepts "192.168.1.255" and rejects "256.1.1.1". The simpler `\d{1,3}(\.\d{1,3}){3}` also accepts 999.999.999.999, which is fine for *finding* IP-like strings in logs but not for validating them.

### URL-friendly slug

```
^[a-z0-9]+(?:-[a-z0-9]+)*$
```

Matches "my-blog-post" and rejects "my--post", "-post" and "Post".

### Extract all URLs from text

```
https?:\/\/[^\s/$.?#].[^\s]*     (with the g flag)
```

From "see https://example.com/a?b=1 and http://x.io" it extracts both URLs.

### Trim whitespace

```
^\s+|\s+$     (with the g flag)
```

Replace matches with an empty string. (In JavaScript, `str.trim()` does the same job and is clearer.)

## Using regex in JavaScript

```js
const re = /(?<year>\d{4})-(?<month>\d{2})/;

re.test("on 2026-12");                 // true
"on 2026-12".match(re).groups.year;    // "2026"
"a1b22c333".match(/\d+/g);             // ["1", "22", "333"]

for (const m of "x1y2".matchAll(/([a-z])(\d)/g)) {
  console.log(m[1], m[2]);             // "x" "1", then "y" "2"
}
```

When you build a regex from a string with `new RegExp("...")`, every backslash must be doubled: `new RegExp("\\d+")`. This is a frequent source of patterns that "work in the tester but not in code".

## Performance: avoid catastrophic backtracking

Nested quantifiers such as `(a+)+$` or `(\w+\s?)*$` can take exponential time on input that *almost* matches. A 30-character string can freeze a browser tab or an API server. This class of denial-of-service bug is called ReDoS. To avoid it:

- Do not nest a quantifier inside another quantified group when both can match the same characters.
- Prefer specific classes (`[^,]*`) to `.*` wherever you can.
- Limit the input length before applying a regex to user input.

## Debugging a regex that does not match

1. **Start small.** Test the first few characters of the pattern, then add one piece at a time until the match breaks.
2. **Check the anchors and flags.** Is a `^...$` preventing a partial match? Do you need `i` or `m`?
3. **Look for unescaped metacharacters**, especially `.`, `?`, `(` and `+` in literal text.
4. **Look at invisible characters.** Tabs, non-breaking spaces and Windows line endings (`\r\n`) often explain a "random" failure.

The [Regex Tester](/tools/regex-tester) helps with every one of these steps. It highlights each match and capture group as you type, and it can explain an existing pattern or write one from a plain-English description. It processes your test text in the browser. The AI features send only the pattern or the description you type.
