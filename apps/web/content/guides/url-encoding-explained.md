URLs can only contain a limited set of characters. Spaces, accented letters, emoji, and characters that already have a job in a URL (`?`, `&`, `=`, `#`, `/`) have to be converted before they go into a link. That conversion is called **URL encoding**, or more precisely **percent-encoding**. When it is done wrong, the result is broken search queries, `%2520` in your links, signatures that never match, and the occasional security hole.

This guide explains which characters need encoding, the difference between JavaScript's encoding functions, why `+` sometimes means a space, and how to fix the most common bugs. You can test any example with the [URL Encoder/Decoder](/tools/url-encoder-decoder).

## How percent-encoding works

Each character that is not allowed is replaced by `%` followed by two hexadecimal digits, the value of each of its bytes in UTF-8:

| Character | UTF-8 bytes | Encoded |
|---|---|---|
| space | `20` | `%20` |
| `&` | `26` | `%26` |
| `/` | `2F` | `%2F` |
| `é` | `C3 A9` | `%C3%A9` |
| `😀` | `F0 9F 98 80` | `%F0%9F%98%80` |

Characters outside ASCII take several bytes in UTF-8, so they become several `%XX` groups. Hex digits are case-insensitive (`%2f` equals `%2F`), but RFC 3986 recommends uppercase.

## Which characters must be encoded

RFC 3986, the URL standard, divides characters into three groups.

**Unreserved: never need encoding.**

```
A–Z  a–z  0–9  -  .  _  ~
```

**Reserved: have a special meaning in URLs.**

```
:  /  ?  #  [  ]  @  !  $  &  '  (  )  *  +  ,  ;  =
```

These are fine when used *for their purpose*, such as the `?` that starts the query string or the `&` between parameters. They must be encoded when they appear *inside a value*. A search for "fish & chips" must send `fish%20%26%20chips`, or the server will see a parameter that ends at "fish ".

**Everything else must always be encoded.** That includes spaces, quotes, `<`, `>`, `%` itself, and all non-ASCII characters.

## The anatomy of a URL

Which characters are special depends on the part of the URL:

```
https://user@example.com:8080/docs/a%20file.pdf?q=fish%20%26%20chips&page=2#results
└─┬─┘   └─┬┘ └────┬────┘ └┬─┘└───────┬────────┘ └────────────┬───────────┘ └──┬──┘
scheme  user    host    port      path                    query          fragment
```

- In the **path**, `/` separates segments, so a `/` inside a file name must be encoded as `%2F`.
- In the **query**, `&` separates parameters and `=` separates names from values, so both must be encoded inside a value.
- `#` always starts the fragment, so a literal `#` anywhere else must be `%23`.

## encodeURI vs encodeURIComponent

JavaScript has two built-in functions, and using the wrong one is the most common URL bug in front-end code.

```js
encodeURIComponent("hello world & café?=/#")
// "hello%20world%20%26%20caf%C3%A9%3F%3D%2F%23"

encodeURI("https://ex.com/a b?q=café&x=1#top")
// "https://ex.com/a%20b?q=caf%C3%A9&x=1#top"
```

- **`encodeURIComponent`** encodes everything except unreserved characters (and `! ' ( ) *`). Use it for **a single value**: one query parameter, one path segment.
- **`encodeURI`** leaves the reserved characters alone, because it assumes you are passing a **complete URL** whose structure must be preserved. It will *not* encode an `&` or `=` inside a value, so it cannot protect your parameters.

The rule: **encode each value with `encodeURIComponent`, then assemble the URL.** Never build a URL first and encode it afterwards.

```js
const url = `https://api.example.com/search?q=${encodeURIComponent(query)}&page=${page}`;
```

Even better, let the platform build the query string for you:

```js
const params = new URLSearchParams({ q: "a b&c=d", e: "é" });
params.toString(); // "q=a+b%26c%3Dd&e=%C3%A9"
```

### The `! ' ( ) *` gap

`encodeURIComponent` leaves `!`, `'`, `(`, `)` and `*` unencoded for historical reasons, even though RFC 3986 lists them as reserved. This usually does not matter, but it breaks strict systems such as OAuth 1.0 and AWS Signature Version 4 signing, where the server re-encodes the URL and compares byte by byte. The Jumpytools encoder follows RFC 3986 strictly and encodes these five characters too (`(` becomes `%28`).

## Plus signs and spaces

There are two conventions for spaces:

- **`%20`** is the RFC 3986 encoding. It is valid everywhere in a URL.
- **`+`** comes from the `application/x-www-form-urlencoded` format that HTML forms use. It means a space **only in the query string** of form-style URLs.

So `?q=a+b` usually means "a b". In a path, `/a+b` means the literal "a+b". This leads to two classic bugs:

1. **A real plus sign turns into a space.** A user searches for "C++" and the server receives "C  " (C followed by two spaces). The fix is to encode `+` as `%2B` in values. `encodeURIComponent` does this.
2. **Phone numbers lose their `+`.** `?phone=+14155550123` arrives as " 14155550123". Same cause, same fix.

When decoding query strings, treat `+` as a space. The URL Decoder does this by default, as browsers do for form submissions.

## Double encoding

```
a b   →   a%20b   →   a%2520b
```

`%25` is the encoding of `%`. If you see `%2520` in a URL, something encoded a value that was **already encoded**. That typically happens when:

- you encode a value and then pass it to a library that encodes it again (`axios` `params`, `URLSearchParams`, `fetch` with a `URL` object);
- a redirect URL is encoded once by your code and again by a framework;
- data stored in encoded form gets encoded again on output.

**Fix:** find the one place where encoding should happen, normally when a single value is inserted into the URL, and remove the others. To repair a double-encoded value, decode it twice.

## Decoding errors

`decodeURIComponent` throws `URIError: URI malformed` when a `%` is not followed by two valid hex digits, or when the bytes are not valid UTF-8. A common real-world example:

```
?discount=100%
```

A bare `%` must be written as `%25`. When decoding user-supplied URLs, wrap the call in `try/catch` and treat failures as invalid input.

## Security notes

- **Encoding is not sanitisation.** URL encoding makes a value safe *inside a URL*. It does not make it safe in HTML, SQL or a shell command. Each context needs its own escaping.
- **Watch for decode-then-check bugs.** If you validate a path and *then* decode it, `..%2F` can turn into `../` after your check and enable path traversal. Decode first, normalise, then validate.
- **Validate redirect targets.** An encoded `//evil.example` inside a `?next=` parameter is a classic open-redirect trick.

## Quick reference

| Task | Use |
|---|---|
| Encode one query value or path segment | `encodeURIComponent(value)` |
| Build a whole query string | `new URLSearchParams(object).toString()` |
| Fix spaces in an otherwise valid full URL | `encodeURI(url)` (rarely the right tool) |
| A literal `+` in a value | Must become `%2B` |
| A literal `%` in a value | Must become `%25` |
| See `%2520` | Double encoding; encode in one place only |

The [URL Encoder/Decoder](/tools/url-encoder-decoder) encodes text strictly according to RFC 3986 and decodes both `%20` and `+` correctly. It shows a clear error for malformed input instead of failing silently. Everything runs in your browser, so tokens and signed URLs stay on your machine.
