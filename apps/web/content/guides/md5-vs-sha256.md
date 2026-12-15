A cryptographic hash function turns any input, whether a word, a password or a 4 GB disk image, into a short fixed-length fingerprint. Hashes are used to verify downloads, detect changed files, deduplicate data, sign software, and build everything from Git to Bitcoin.

The names you will see most are MD5, SHA-1 and SHA-256. They are not interchangeable: two of them are broken for security purposes, and none of them should be used on its own to store passwords. This guide explains why, and which function to use for which job. You can compute any of these hashes with the [Hash Generator](/tools/hash-generator).

## What a hash function guarantees

A good cryptographic hash has four properties:

1. **Deterministic:** the same input always gives the same output.
2. **Fixed length:** MD5 always produces 128 bits and SHA-256 always produces 256 bits, whether the input is one byte or one terabyte.
3. **One-way (preimage resistance):** given a hash, you cannot work out an input that produces it, other than by guessing.
4. **Collision resistance:** you cannot find two *different* inputs with the same hash.

A fifth, visible property is the **avalanche effect**: changing a single bit of input changes about half the output bits.

```
SHA-256("hello") = 2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824
SHA-256("Hello") = 185f8db32271fe25f561a6fc938b2e264306ec304eda518007d1764826381969
```

One capital letter, and the two outputs have nothing visibly in common.

### Hashing is not encryption

Encryption is reversible with a key. Hashing is not reversible at all: there is no key, and the original input is gone. If someone offers to "decrypt" an MD5 hash, what they actually do is look it up in a table of hashes of common inputs. That works for `password123` and fails for anything random.

## The algorithms compared

| Algorithm | Output size | Hex length | Year | Security status |
|---|---|---|---|---|
| MD5 | 128 bits | 32 characters | 1992 | **Broken.** Collisions take seconds on a laptop |
| SHA-1 | 160 bits | 40 characters | 1995 | **Broken.** Practical collisions since 2017 |
| SHA-224 | 224 bits | 56 characters | 2004 | Secure (truncated SHA-256) |
| SHA-256 | 256 bits | 64 characters | 2001 | **Secure.** The standard choice |
| SHA-384 | 384 bits | 96 characters | 2001 | Secure (truncated SHA-512) |
| SHA-512 | 512 bits | 128 characters | 2001 | Secure |

SHA-224, SHA-256, SHA-384 and SHA-512 are all members of the **SHA-2** family, published by NIST. All six algorithms are available in the [Hash Generator](/tools/hash-generator), which shows every result side by side in hex or Base64.

## Why MD5 is broken

In 2004, Xiaoyun Wang and colleagues demonstrated practical MD5 collisions. Within a few years, researchers could create two different files with the same MD5 hash in seconds. More dangerously, they could create *chosen-prefix* collisions, where the attacker picks the beginning of both files.

This is not theoretical. In 2008, researchers used an MD5 collision to create a rogue certificate authority certificate that browsers would have trusted. In 2012, the **Flame** espionage malware used an MD5 chosen-prefix collision to forge a Microsoft code-signing certificate and spread through Windows Update.

**Still acceptable:** non-security checksums, such as detecting accidental corruption, cache keys, or partitioning data, where nobody benefits from creating a collision.

**Never acceptable:** digital signatures, certificates, password storage, integrity checks against an attacker, or anything else where someone might *want* two inputs to collide.

## Why SHA-1 is broken

In 2017, Google and CWI Amsterdam published **SHAttered**: two different PDF files with the same SHA-1 hash. It cost about 6,500 CPU-years and 110 GPU-years of computation. In 2020, the **"SHA-1 is a Shambles"** attack produced a *chosen-prefix* collision for about $45,000 of rented GPU time, and used it to forge PGP keys.

Browsers stopped trusting SHA-1 certificates in 2017. Git historically used SHA-1 for object IDs. It now detects the known collision attack and supports SHA-256 repositories.

**Treat SHA-1 like MD5:** acceptable for non-adversarial checksums and legacy compatibility, not for anything new where security matters.

## SHA-256: the default

SHA-256 has no known practical attacks. Finding a collision by brute force would take about 2^128 operations, far beyond any conceivable computing power. It is the hash used by TLS certificates, Bitcoin, code signing, Docker image digests and Subresource Integrity in browsers.

**When to choose a different SHA-2 member:**

- **SHA-512** is often *faster* than SHA-256 on 64-bit CPUs without SHA hardware acceleration, and gives a larger security margin.
- **SHA-384** is required by some government and compliance profiles.
- **SHA-224** exists mainly for constrained protocols that need a shorter output.

SHA-3 (2015) is a completely different design and a good backup if SHA-2 were ever weakened, but SHA-2 remains the more widely supported choice.

### Watch out for length extension

SHA-256 and SHA-512 (but not SHA-3, and not the truncated SHA-224 and SHA-384) are vulnerable to *length extension*. If you compute `SHA-256(secret + message)` as an authentication tag, an attacker who sees the tag can compute a valid tag for `message + extra data` without knowing the secret.

**Fix:** to authenticate messages with a secret key, use **HMAC** (`HMAC-SHA256`). It is designed for exactly this purpose and is not vulnerable. Webhooks from Stripe, GitHub and Slack are all signed with HMAC-SHA256.

## Never store passwords with a plain hash

This is the most important rule in this guide. **MD5, SHA-1 and SHA-256 are all wrong for storing passwords**, including when you add a salt.

The problem is speed. These functions are designed to be fast, and a single modern GPU can compute billions of SHA-256 hashes per second. If your password database leaks, an attacker can test every common password, every dictionary word with variations, and every short random string against every account in a few hours.

Password hashing needs functions that are deliberately **slow** and **memory-hard**:

| Function | Notes |
|---|---|
| **Argon2id** | Winner of the Password Hashing Competition. Recommended first choice by OWASP |
| **scrypt** | Memory-hard and well established |
| **bcrypt** | Older, widely available, still acceptable. Truncates input at 72 bytes |
| **PBKDF2** | Use when FIPS compliance is required, with a high iteration count (OWASP suggests 600,000 for PBKDF2-HMAC-SHA256) |

All of these add a unique random **salt** for each password automatically, so two users with the same password get different hashes and precomputed "rainbow tables" are useless.

If you are building a login system, use your framework's built-in password hashing (Django, Rails, Laravel, ASP.NET Identity and Spring Security all provide one) rather than calling a hash function yourself.

## Practical uses and the right choice

| Task | Use |
|---|---|
| Verify a file download against a published checksum | SHA-256 (or whatever the publisher provides) |
| Detect changed files, deduplicate, cache keys | SHA-256; MD5 is acceptable if no attacker is involved |
| Sign webhooks or API requests with a shared secret | HMAC-SHA256 |
| Digital signatures, certificates | SHA-256 or stronger, via a signature scheme |
| Store user passwords | Argon2id, scrypt or bcrypt. **Never** a plain hash |
| Generate unique IDs | Use a UUID, not a hash of a timestamp |

### How to verify a download

When a project publishes a SHA-256 checksum next to a file, compute the hash of the file you downloaded and compare:

```bash
# macOS / Linux
shasum -a 256 installer.dmg

# Windows PowerShell
Get-FileHash installer.exe -Algorithm SHA256
```

If even one character differs, the file is corrupted or has been tampered with. Do not run it. The checksum must come from a trustworthy source, such as the project's HTTPS site or a signed release, because an attacker who can replace the file can often replace a checksum hosted next to it.

## Text encoding matters

A hash is computed over **bytes**, not characters, so the same text can hash differently depending on encoding:

- **Trailing newlines:** `echo "hello" | shasum -a 256` hashes `hello\n`, not `hello`. Use `echo -n` or `printf` to match the hash of the bare word.
- **Unicode normalisation:** "é" can be one code point or two ("e" plus a combining accent), giving different bytes and different hashes.
- **Line endings:** Windows `\r\n` and Unix `\n` produce different hashes for otherwise identical files.

The Hash Generator hashes text as UTF-8, the standard on the web. For reference, the hashes of the empty string, which you will often see in logs, are:

```
MD5("")     = d41d8cd98f00b204e9800998ecf8427e
SHA-1("")   = da39a3ee5e6b4b0d3255bfef95601890afd80709
SHA-256("") = e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
```

If you see one of these where you expected a real hash, the input was empty.

## Summary

- **MD5 and SHA-1 are broken**. Use them only for non-security checksums and legacy compatibility.
- **SHA-256 is the default** for integrity, signatures and fingerprints.
- **HMAC-SHA256**, not `SHA-256(secret + message)`, for authenticating messages.
- **Argon2id, scrypt or bcrypt** for passwords. Never a fast hash.
- Hashes depend on **exact bytes**, so watch out for newlines and encodings.

Compute MD5, SHA-1 and SHA-2 hashes of any text instantly with the [Hash Generator](/tools/hash-generator). The hashing runs in your browser, so the text you enter is never sent anywhere.
