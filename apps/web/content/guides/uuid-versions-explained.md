A UUID (Universally Unique Identifier) is a 128-bit value that any computer can generate independently, without asking a central server for the next ID, while being practically certain that no other computer will ever generate the same one. That property makes UUIDs the default choice for database keys in distributed systems, request IDs in logs, file names for uploads, and idempotency keys in payment APIs.

There are several *versions* of UUID, and they are not interchangeable. This guide explains how versions 1, 4 and 7 are built, how unlikely a collision really is, and which version to choose. You can generate v4 and v1 UUIDs with the [UUID Generator](/tools/uuid-generator).

## Anatomy of a UUID

Every UUID is written as 32 hexadecimal digits in five groups, 8-4-4-4-12:

```
f47ac10b-58cc-4372-a567-0e02b2c3d479
              ^    ^
              |    variant (8, 9, a or b)
              version (4)
```

Two parts of the string are fixed:

- **The version digit** is the first digit of the third group. Here it is `4`, so this is a version 4 UUID. You can identify any UUID's version at a glance.
- **The variant digit** is the first digit of the fourth group. For standard UUIDs it is always `8`, `9`, `a` or `b`.

The remaining bits are filled differently in each version. UUIDs were originally specified in RFC 4122 (2005). RFC 9562 replaced it in 2024 and added versions 6, 7 and 8.

"GUID" is Microsoft's name for the same thing. A GUID and a UUID have the same format.

## Version 4: random

A v4 UUID is **122 random bits** plus the six fixed version and variant bits. It contains no information at all: no time, no machine, no sequence.

```
3b241101-e2bb-4255-8caf-4136c566a962
```

**Strengths:**

- Reveals nothing about when or where it was created, so it is safe to expose in URLs and APIs.
- Trivial to generate. Every language has a built-in function, such as `crypto.randomUUID()` in browsers and Node.js and `uuid.uuid4()` in Python.

**Weaknesses:**

- **Random order hurts database indexes.** B-tree indexes, the default in PostgreSQL and MySQL, work best when new keys are added at the end. Random keys land all over the index, causing page splits, poor cache use and larger indexes. On write-heavy tables with hundreds of millions of rows, this becomes a real performance cost.
- You cannot sort records by creation time using the ID.

### How likely is a collision?

With 122 random bits there are about 5.3 × 10^36 possible v4 UUIDs. The *birthday problem* tells us how many you need to generate before a collision becomes likely:

| UUIDs generated | Probability of at least one collision |
|---|---|
| 1 billion (10^9) | about 1 in 10^19 |
| 1 trillion (10^12) | about 1 in 10^13 |
| 2.7 × 10^18 | 50% |

Generating a billion UUIDs per second, it would take about **86 years** to reach a 50% chance of a single collision. In practice, collisions come from **broken random number generators**, such as a virtual machine cloned with the same random seed or a non-cryptographic `Math.random()` implementation, not from bad luck. Always generate UUIDs with a cryptographically secure source. The Jumpytools generator uses the browser's Web Crypto API.

## Version 1: timestamp and node

A v1 UUID combines:

- a **60-bit timestamp**, counting 100-nanosecond intervals since 15 October 1582 (the start of the Gregorian calendar),
- a **14-bit clock sequence**, which protects against duplicates if the clock moves backwards,
- a **48-bit node ID**, originally the computer's network card (MAC) address.

**Strengths:** IDs created on the same machine are roughly ordered in time, and the timestamp can be recovered from the UUID.

**Weaknesses:**

- **Privacy.** A v1 UUID can reveal *when* it was created and *which machine* created it. The Melissa virus author was traced in 1999 partly through the MAC address embedded in a Word document's GUID. Modern generators, including browser-based ones like ours, use a random node ID instead of a real MAC address. A v1 UUID still reveals its creation time.
- **Poor index order despite the timestamp.** v1 stores the *low* bits of the time first, so consecutive v1 UUIDs do not sort in creation order as strings or bytes.

v1 is mainly used today for compatibility with existing systems, such as older Cassandra schemas that rely on `timeuuid`.

## Version 7: time-ordered (the modern choice)

Version 7, standardised in RFC 9562 (2024), fixes the problems of both:

```
018bcfe5-6800-7xxx-yxxx-xxxxxxxxxxxx
└─ 48-bit Unix time in ms ─┘ └ random bits ┘
```

- The first **48 bits are a Unix timestamp in milliseconds**, stored most significant byte first, so v7 UUIDs **sort in creation order**, both as strings and as bytes.
- The remaining **74 bits are random** (or partly a counter), so IDs are still unpredictable and collision-resistant.

That gives you the index-friendly, append-only insert pattern of an auto-increment integer, together with the decentralised generation of v4. PostgreSQL 18 includes a built-in `uuidv7()` function, and libraries exist for every major language.

The trade-off: a v7 UUID reveals its creation time to the millisecond. For most records (orders, events, messages) that is harmless. For IDs where timing could leak something sensitive, use v4.

> The Jumpytools UUID Generator currently produces versions 4 and 1. For v7, use your language's UUID library or your database's built-in function.

## Which version should you use?

| Use case | Recommended | Why |
|---|---|---|
| Primary keys in a write-heavy database | **v7** | Time-ordered inserts keep B-tree indexes compact |
| Public IDs in URLs, API resources | **v4** (or v7) | v4 reveals nothing; v7 reveals only creation time |
| Idempotency keys, request and trace IDs | **v4** | Pure randomness, no ordering needed |
| Session tokens, password-reset links | **Neither** | Use a dedicated random token of 128+ bits |
| Compatibility with existing v1 data | **v1** | Only when a system requires it |

### UUIDs are not secrets

A UUID is designed to be *unique*, not *unguessable*. Although v4 UUIDs come from a secure random source in good implementations, the specification does not require that, and v1 and v7 are partly predictable. Never use a UUID as the only thing protecting a resource, such as an "unlisted" document link or a password-reset token. Use a purpose-built random token and an expiry time.

## Storing UUIDs efficiently

- **Use a native type** when your database has one (`uuid` in PostgreSQL). It stores 16 bytes instead of 36 characters.
- In MySQL, store `BINARY(16)` rather than `CHAR(36)`. MySQL 8 provides `UUID_TO_BIN()` and `BIN_TO_UUID()`.
- **Normalise the case.** UUIDs are case-insensitive, but string comparisons are not. Pick lowercase (RFC 9562 recommends lowercase output) and stick to it.
- **Keep the hyphens** in text form unless a system requires otherwise. The hyphenated 36-character form is the one everyone recognises.

## Summary

- **v4** is random and reveals nothing. It is the safe default for public identifiers.
- **v1** is time-based and mostly legacy. It can reveal its creation time.
- **v7** is time-ordered and random. It is the best choice for database primary keys in new systems.
- Collisions are not a practical concern when UUIDs come from a cryptographically secure generator.
- UUIDs are identifiers, not secrets.

Need a batch of IDs for test data or fixtures? The [UUID Generator](/tools/uuid-generator) creates up to 100 v4 or v1 UUIDs at once, with options for uppercase output and with or without hyphens, entirely in your browser.
