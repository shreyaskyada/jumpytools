JSON looks like JavaScript, so most people write it the way they would write a JavaScript object, and that is where nearly every parse error comes from. JSON is a much stricter language than the JavaScript object syntax it was based on. A config file that "looks fine", or an API body copied out of a log, often fails because of one character.

This guide covers the errors that show up most often in practice. For each one you get the exact message a modern browser or Node.js prints (V8, the engine in Chrome, Edge and Node), why it happens, and how to fix it. To check your own document as you read, paste it into the [JSON Formatter](/tools/json-formatter). It shows the line and column of the first error.

## How to read a JSON error message

Every V8 message has the same useful part at the end: a **position**, and in recent versions also a **line and column**.

```
Expected double-quoted property name in JSON at position 8 (line 1 column 9)
```

The position counts characters from the start of the text, beginning at 0. Two things make it easier to use:

- **The error is reported where the parser gave up, not where the mistake is.** For a trailing comma, the parser complains about the `}` *after* the comma, because only at that point does it know a property name is missing.
- **Only the first error is reported.** Parsing stops at the first problem. If there are three mistakes you will fix them one at a time, so re-validate after each fix.

## 1. Trailing commas

```json
{ "name": "Ada", "age": 36, }
```

```
Expected double-quoted property name in JSON at position 27
```

JavaScript, TypeScript and most modern languages allow a comma after the last item of a list. JSON does not, in objects or in arrays. This is the single most common JSON error, usually caused by deleting the last property of an object and leaving its comma behind.

**Fix:** remove the comma before the closing `}` or `]`. If your file is really a config file edited by people, consider a format that allows trailing commas, such as JSON5 or JSONC (the "JSON with comments" variant VS Code uses for `settings.json`). Do this only when the program reading the file supports it.

## 2. Single quotes

```json
{ 'name': 'Ada' }
```

```
Expected property name or '}' in JSON at position 1
```

JSON strings must use **double quotes**, both for keys and for values. Single quotes are not part of the grammar at all. This usually happens when you copy an object out of Python (`print(dict)` outputs single quotes) or out of JavaScript source code.

**Fix:** replace the single quotes with double quotes. If the data came from Python, serialise it with `json.dumps(data)` instead of printing the dict. In JavaScript, use `JSON.stringify(value)` instead of building the string by hand.

## 3. Unquoted property names

```json
{ name: "Ada" }
```

```
Expected property name or '}' in JSON at position 1
```

In JavaScript, `{ name: "Ada" }` is a valid object literal. In JSON, every key must be a quoted string.

**Fix:** wrap every key in double quotes: `{ "name": "Ada" }`.

## 4. Comments

```json
{
  "port": 8080 // default port
}
```

```
Expected ',' or '}' after property value in JSON at position 15
```

JSON has no comment syntax, neither `//` nor `/* */`. Douglas Crockford, who specified JSON, deliberately left comments out so that people could not use them as parsing directives.

**Fix:** remove the comments. If you need to document a value, either add a real property such as `"_comment": "default port"` that the application ignores, or use a format that supports comments (JSONC, JSON5, YAML or TOML), provided your reader understands it.

## 5. `undefined`, `NaN`, `Infinity` and other JavaScript values

```json
{ "score": NaN, "nickname": undefined }
```

```
Unexpected token 'N', "{"score": NaN..." is not valid JSON
```

JSON has exactly six kinds of value: string, number, object, array, `true`/`false`, and `null`. `undefined`, `NaN`, `Infinity`, dates, functions and regular expressions do not exist in JSON.

This error usually means someone concatenated strings to build JSON instead of serialising. `JSON.stringify` handles these values automatically, which is one more reason to always use it:

| JavaScript value | What `JSON.stringify` produces |
|---|---|
| `undefined` (as a property value) | Property is omitted |
| `NaN`, `Infinity` | `null` |
| `new Date(0)` | `"1970-01-01T00:00:00.000Z"` (a string) |
| A function | Property is omitted |

**Fix:** use `null` for "no value", strings for dates (ISO 8601 is the convention), and generate JSON with a serialiser rather than template strings.

## 6. Capitalised `True`, `False` and `None`

```json
{ "active": True, "parent": None }
```

```
Unexpected token 'T', "{"active": True..." is not valid JSON
```

These are Python literals. JSON's literals are lowercase: `true`, `false` and `null`.

**Fix:** convert with `json.dumps()` in Python, which writes the correct literals, rather than calling `str()` on a dict.

## 7. Unescaped backslashes and control characters

```json
{ "path": "C:\Users\ada" }
```

```
Bad escaped character in JSON at position 12
```

Inside a JSON string, a backslash starts an escape sequence. Only `\"`, `\\`, `\/`, `\b`, `\f`, `\n`, `\r`, `\t` and `\uXXXX` are valid, so `\U` and `\a` are errors. Windows file paths and regular expressions cause this all the time.

A related error is a **literal newline or tab** inside a string:

```
Bad control character in string literal in JSON at position 11
```

**Fix:** double every backslash (`"C:\\Users\\ada"`), and write line breaks as `\n` rather than pressing Enter inside a string. Using forward slashes in paths (`C:/Users/ada`) also works on Windows and avoids the problem.

## 8. Leading zeros, leading decimal points and other number formats

```json
{ "code": 007, "ratio": .5, "hex": 0xFF }
```

```
Unexpected number in JSON at position 10
```

JSON numbers are decimal only. They may not have leading zeros (`007`), a bare leading decimal point (`.5`), a plus sign (`+1`), hex (`0xFF`) or a trailing decimal point (`1.`).

**Fix:** write `7`, `0.5` and `255`. If the leading zeros matter, as in ZIP codes, phone numbers and IDs, the value is not really a number. Store it as a string: `"code": "007"`.

## 9. Two documents, or text after the end

```json
{"id": 1}{"id": 2}
```

```
Unexpected non-whitespace character after JSON at position 9
```

A JSON text contains exactly one value. This error appears when you paste two API responses back to back, or when the file is actually **NDJSON / JSON Lines** (one JSON object per line, common in logs and data exports).

**Fix:** to combine documents, wrap them in an array: `[{"id": 1}, {"id": 2}]`. If the file is JSON Lines, parse it line by line rather than as one document.

## 10. Missing brackets and truncated responses

```json
[1, 2
```

```
Expected ',' or ']' after array element in JSON at position 5
```

The error position points at the very end of the input. That usually means the document was cut off: a response that hit a size limit, a log line that was truncated, or a copy that missed the last few characters.

**Fix:** if you control the source, fetch the data again rather than guessing at the missing part. If the document was written by hand, count the brackets: every `{` needs a `}` and every `[` needs a `]`, and the error position tells you which one the parser was still waiting for.

## Errors that are not syntax errors

Some JSON parses without complaint and still causes bugs. Watch for these three.

### Duplicate keys

```json
{ "role": "user", "role": "admin" }
```

The JSON specification (RFC 8259) only says keys *should* be unique. Most parsers, including `JSON.parse`, silently keep the **last** value, so this object has `role` set to `"admin"`. Different parsers can disagree about which value wins, and that has caused real security bugs. The Jumpytools formatter warns about duplicate keys for this reason.

### Large integers that lose precision

```js
JSON.parse("9007199254740993") // → 9007199254740992
```

JavaScript numbers are 64-bit floating point, so integers above 2^53 − 1 (9,007,199,254,740,991) cannot be represented exactly. Database IDs and Twitter/X snowflake IDs regularly exceed this. **Fix:** send large IDs as strings. (The Jumpytools formatter keeps the original digits of such numbers when it formats them, but the code that consumes your JSON probably will not.)

### A byte-order mark at the start of the file

Some Windows editors save UTF-8 files with an invisible BOM (`U+FEFF`) as the first character. Some parsers reject it. If a file that looks perfect fails at position 0, save it again as "UTF-8 without BOM".

## A quick checklist

When a JSON document fails to parse, go through this list in order:

1. Read the **line and column** in the error, then look at the character *just before* that position.
2. Look for a **trailing comma** before `}` or `]`.
3. Make sure every key and string uses **double quotes**.
4. Remove **comments**.
5. Replace `undefined`, `NaN`, `True`, `None` with valid JSON values.
6. Double any **backslashes** inside strings.
7. Check that the input is **one** complete document and was not truncated.

Most errors are fixed by step 3. For the rest, paste the document into the [JSON Formatter](/tools/json-formatter), fix the error it highlights, and repeat until it validates. Everything runs in your browser, so production payloads and tokens are never uploaded anywhere.
