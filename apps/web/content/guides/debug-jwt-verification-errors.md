Your API returns `401 Unauthorized`, and the logs say `invalid signature`, `jwt expired` or `jwt audience invalid`. JWT errors are frustrating because the token is an opaque string and the error message tells you *which* check failed but not *why*.

The good news is that a JWT carries almost everything you need to debug it. This guide walks through a fixed order of checks, from "is this even a JWT" to "is the clock wrong", that finds the cause of nearly every verification failure. You can follow along by pasting your token into the [JWT Decoder](/tools/jwt-decoder). It decodes and verifies the token entirely in your browser, so production tokens and keys are not sent anywhere.

## First: what verification actually checks

A JWT (RFC 7519) has three Base64URL-encoded parts separated by dots:

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjMifQ.<signature>
        header                            payload
```

When a server verifies a token, it normally runs these checks in order:

1. **Structure:** three parts, each valid Base64URL, header and payload valid JSON.
2. **Algorithm:** the `alg` in the header is one the server accepts.
3. **Signature:** recomputing the signature over `header.payload` with the server's key gives the same bytes.
4. **Time claims:** `exp` (expires) is in the future and `nbf` (not before) is in the past.
5. **Identity claims:** `iss` (issuer) and `aud` (audience) match what the server expects.

Each error message maps to one of these steps. Work through them in the same order.

## Step 1: Make sure you are looking at the right string

A surprising number of "malformed" errors (`jwt malformed`, `Invalid token specified`) are not token problems at all:

- **The `Bearer ` prefix is included.** The `Authorization` header is `Bearer eyJ...`. Only the part after the space is the token.
- **Quotes or whitespace came along.** Tokens copied from JSON responses often include the surrounding `"`, and tokens copied from terminals can contain line breaks.
- **It is an opaque token, not a JWT.** Many OAuth providers issue access tokens that are random strings, which only the provider can validate (through *token introspection*). If the string does not contain two dots, or does not start with `eyJ` (the Base64 encoding of `{"`), it is probably not a JWT.
- **It is a JWE, not a JWS.** An encrypted JWT has **five** parts, not three, and cannot be read without the decryption key.

**Check:** paste the token into the [JWT Decoder](/tools/jwt-decoder). If it shows a header and payload, the structure is fine and you can move on.

## Step 2: Check the algorithm

Look at the decoded header:

```json
{ "alg": "RS256", "typ": "JWT", "kid": "2024-key-1" }
```

Errors like `invalid algorithm` or `alg mismatch` mean the server's allowed list does not include this `alg`. The usual causes:

- **Symmetric vs asymmetric mix-up.** `HS256` uses one shared secret for signing and verifying. `RS256` and `ES256` use a private key to sign and a public key to verify. A server configured with an RSA public key cannot verify an `HS256` token, and the reverse is also true.
- **An unexpected `"alg": "none"`.** That is an unsigned token. A correctly configured server must reject it. If your server *accepts* it, you have a security vulnerability, not a bug.

**Fix:** configure the verifier with an explicit list of allowed algorithms, for example `algorithms: ['RS256']` in the Node `jsonwebtoken` library. Never let the token's own header choose the algorithm.

## Step 3: Debug `invalid signature`

This is the most common error and has the most causes. The signature is a cryptographic check over the exact bytes of the header and payload, so a single wrong byte in the key or the token makes verification fail.

### For HS256 / HS384 / HS512 (shared secret)

- **Different secrets.** The issuer and verifier read the secret from different environment variables, or one of them uses a stale value. Print a hash of the secret, never the secret itself, on both sides and compare.
- **Base64 secret vs raw secret.** Some systems store the secret Base64-encoded and decode it before signing, while others use the string as-is. `c2VjcmV0` used as text is a completely different key from `c2VjcmV0` decoded to `secret`. Auth0, for example, has historically shown secrets in Base64.
- **Trailing newline.** Secrets loaded from files or Kubernetes secrets often end in `\n`. The newline is part of the key.

### For RS256 / ES256 (public/private key)

- **Wrong public key.** Identity providers rotate keys. The header's `kid` (key ID) tells you which key signed the token. Find the key with that `kid` in the provider's JWKS endpoint (often `/.well-known/jwks.json`). If your service caches keys, the cache may not have the new key yet.
- **PEM formatting.** The key must include the `-----BEGIN PUBLIC KEY-----` and `-----END PUBLIC KEY-----` lines, with line breaks intact. Keys stored in environment variables often have their newlines replaced with literal `\n` text, which breaks parsing.
- **Certificate instead of key.** A `BEGIN CERTIFICATE` block is not a public key. Most libraries need the key extracted from it.

### Was the token modified?

If even one character of the payload changes, the signature no longer matches. This is the intended behaviour. If someone edited the payload, for example to test a different user ID, the token will rightly fail.

**Check:** paste the token into the [JWT Decoder](/tools/jwt-decoder) and enter the secret or PEM public key in the verification section. If it verifies there but not on your server, the problem is your server's key configuration. If it fails in both places, the key really is wrong (or the token was altered).

To experiment safely, use the [JWT Generator](/tools/jwt-generator) to sign a test token with a key you control, then check that your server accepts it. That separates "my verification code is wrong" from "I have the wrong key".

## Step 4: Debug `jwt expired` and `jwt not active`

Time claims are Unix timestamps in **seconds**:

```json
{ "iat": 1700000000, "nbf": 1700000000, "exp": 1700003600 }
```

- `jwt expired` means the current time is after `exp`.
- `jwt not active` (or `nbf` errors) means the current time is before `nbf`.

The JWT Decoder shows whether the token has expired and how long ago. To convert any of these values to a readable date, use the [Timestamp Converter](/tools/timestamp-converter): `1700000000` is 14 November 2023, 22:13:20 UTC.

Common causes:

- **The token really expired.** Access tokens are often valid for only 5 to 60 minutes. The client should use its refresh token to get a new one.
- **Clock skew.** If the issuer's clock is a few seconds ahead of the verifier's, a brand-new token can fail the `nbf` or `iat` check. Fix the clocks with NTP, and allow a small tolerance (30 to 60 seconds) in the verifier. In `jsonwebtoken` this option is `clockTolerance`.
- **Milliseconds instead of seconds.** If a custom issuer wrote `exp: Date.now() + 3600000`, the value is in milliseconds and would read as a date about 50,000 years in the future. Some libraries then reject the token and others accept it forever. JWT time claims must be seconds: `Math.floor(Date.now() / 1000) + 3600`.

## Step 5: Debug `jwt audience invalid` and `jwt issuer invalid`

```
jwt audience invalid. expected: https://api.example.com
```

The `aud` claim says who the token is *for*, and `iss` says who created it. The verifier compares both with its configuration.

- **Token for the wrong API.** In OAuth, the client requests a token for a specific audience. A token issued for `https://api.example.com` is correctly rejected by `https://billing.example.com`.
- **Staging token sent to production.** The `iss` will be the staging tenant's URL.
- **Trailing slashes and exact matches.** `https://auth.example.com` and `https://auth.example.com/` are different strings. Compare them exactly.
- **`aud` can be an array.** `"aud": ["api", "web"]` is valid. Verifiers accept the token if any entry matches.

**Check:** compare the decoded `iss` and `aud` with your server's configuration, character by character.

## A debugging checklist

| Error message | Most likely cause | First thing to check |
|---|---|---|
| `jwt malformed` | Not a JWT, or the `Bearer ` prefix or quotes are included | Paste into a decoder |
| `invalid algorithm` | HS vs RS mismatch, or `alg` not in the allowed list | Header `alg` |
| `invalid signature` | Wrong secret or key, rotated key, PEM formatting | Header `kid`, key source |
| `jwt expired` | Token lifetime elapsed, clock skew | `exp` against current time |
| `jwt not active` | Issuer clock ahead of verifier clock | `nbf` and server clocks |
| `jwt audience invalid` | Token issued for a different API | `aud` against config |
| `jwt issuer invalid` | Wrong environment or tenant | `iss` against config |

## Never put secrets in a JWT

While debugging, remember that a signed JWT is **encoded, not encrypted**. Anyone who has the token can read the payload, and that is exactly what the decoder does. A signature proves the token has not been changed. It does not hide anything. Keep passwords, API keys and personal data out of JWT payloads, and treat tokens themselves as credentials: do not paste production tokens into tools that send them to a server.
