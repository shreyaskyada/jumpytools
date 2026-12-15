A Unix timestamp is the simplest possible way to record a moment in time: a single number that counts seconds since a fixed starting point. Databases, log files, JWTs, APIs and file systems all use timestamps because a number is compact, sorts correctly and means the same thing everywhere on Earth.

They also cause a steady stream of bugs: dates that show up in the year 1970 or 55,000, events that are off by exactly a few hours, and reports that count the same day twice. This guide explains what a timestamp actually represents and how to avoid each of those mistakes. To convert any timestamp mentioned here, use the [Timestamp Converter](/tools/timestamp-converter).

## What a Unix timestamp is

A Unix timestamp (also called *epoch time* or *POSIX time*) is the number of seconds that have elapsed since **00:00:00 UTC on 1 January 1970**, a moment known as the *Unix epoch*.

| Timestamp | Moment (UTC) |
|---|---|
| `0` | 1 January 1970, 00:00:00 |
| `1700000000` | 14 November 2023, 22:13:20 |
| `1735689600` | 1 January 2025, 00:00:00 |
| `2147483647` | 19 January 2038, 03:14:07 |

Negative timestamps represent moments before 1970, so `-86400` is 31 December 1969.

### A timestamp has no time zone

This is the most important idea in this guide. `1700000000` is a single instant, the same instant everywhere. In London it was 22:13 on 14 November, and in Tokyo it was 07:13 on 15 November. Both are the same timestamp.

A time zone only enters the picture when you **display** a timestamp to a person. When a timestamp appears "off by five hours", the timestamp is almost never wrong. Something converted it using the wrong time zone.

### Leap seconds are ignored

Unix time pretends that every day has exactly 86,400 seconds. When the world's clocks add a leap second, Unix time effectively repeats a second. This keeps calendar arithmetic simple (midnight is always a multiple of 86,400) and only matters for scientific timing. If your work involves astronomy or satellite navigation, use TAI or GPS time instead.

## Seconds, milliseconds, microseconds and nanoseconds

Different systems count in different units, and mixing them up is the most common timestamp bug.

| Unit | Digits today | Example for the same moment | Common sources |
|---|---|---|---|
| Seconds | 10 | `1700000000` | Unix, PHP, Python `time.time()` (integer part), JWT `exp`/`iat`, most SQL |
| Milliseconds | 13 | `1700000000000` | JavaScript `Date.now()`, Java `System.currentTimeMillis()` |
| Microseconds | 16 | `1700000000000000` | PostgreSQL internals, Python `datetime` precision |
| Nanoseconds | 19 | `1700000000000000000` | Go `time.UnixNano()`, InfluxDB, OpenTelemetry |

**Counting digits is the quickest way to identify the unit.** For dates between 2001 and 2286, a seconds timestamp has 10 digits and a milliseconds timestamp has 13. The [Timestamp Converter](/tools/timestamp-converter) detects the unit automatically using the same rule, and you can override it if needed.

### What goes wrong when the units are mixed

- **Seconds read as milliseconds:** `new Date(1700000000)` in JavaScript gives **20 January 1970**. If your UI shows dates in January 1970, someone passed seconds to a function that expects milliseconds. Multiply by 1000.
- **Milliseconds read as seconds:** `1700000000000` treated as seconds lands in the **year 55,840**, which overflows many date libraries. Divide by 1000.

```js
// JavaScript works in milliseconds
const nowSeconds = Math.floor(Date.now() / 1000);
const date = new Date(timestampSeconds * 1000);
```

```python
# Python works in seconds (as a float)
import time, datetime
now_seconds = int(time.time())
date = datetime.datetime.fromtimestamp(ts, tz=datetime.timezone.utc)
```

Note the `tz=datetime.timezone.utc` in Python. Without it, `fromtimestamp` uses the server's local time zone, which is a classic source of the "off by a few hours" bug.

## Converting timestamps safely

### Store UTC, convert at the edges

The rule that prevents most time-zone bugs:

1. **Store and transmit** instants as Unix timestamps, or as ISO 8601 strings with an explicit offset such as `2023-11-14T22:13:20Z`.
2. **Do all arithmetic** (durations, comparisons, sorting) on those UTC values.
3. **Convert to a local time zone only when displaying** to a person, using that person's zone.

### Use ISO 8601 when people will read it

`2023-11-14T22:13:20Z` is unambiguous: the `Z` means UTC. `2023-11-14T17:13:20-05:00` is the same instant written in New York's offset. Avoid formats like `11/14/2023`, which people in the US read as 14 November and people in most other countries cannot parse at all (there is no 14th month).

### Time zones are not offsets

An offset like `-05:00` is a fixed difference from UTC. A time zone like `America/New_York` is a *set of rules* that changes the offset during daylight saving time, so it is `-05:00` in winter and `-04:00` in summer. Governments also change these rules, sometimes with only weeks of notice.

That is why you should store the **IANA zone name** (`Europe/Berlin`), not the offset, for anything that repeats, such as a weekly meeting at 09:00 local time. To see how one moment looks across several zones, or to find meeting times that work for everyone, use the [Time Zone Converter](/tools/timezone-converter).

## Daylight saving time traps

- **Some local times do not exist.** When clocks spring forward, 02:30 local time is skipped. A job scheduled for "02:30 every day" will not run that day, or it will run at 03:30, depending on the scheduler.
- **Some local times happen twice.** When clocks fall back, 01:30 occurs twice. A local time alone cannot tell you which one is meant. A timestamp can.
- **Days are not always 24 hours.** In zones with daylight saving time, one day a year has 23 hours and one has 25. Adding `86400` seconds to "midnight" can land you at 23:00 or 01:00. To add calendar days, use a date library's day arithmetic, not raw seconds.

## The year 2038 problem

Older systems store timestamps as **signed 32-bit integers**, which can hold values up to `2147483647`, or **03:14:07 UTC on 19 January 2038**. One second later, the counter overflows to a large negative number, which represents a date in December 1901.

Modern 64-bit systems are not affected: a 64-bit counter of seconds lasts for about 292 billion years. Risk remains in embedded devices, old file formats, database columns declared as 32-bit `INT`, and any code that casts a timestamp to a 32-bit integer. If you design a schema today, use a 64-bit column (`BIGINT`) or a native timestamp type.

## Timestamps in JWTs and APIs

JWT time claims (`exp`, `iat`, `nbf`) are defined in **seconds**. A common mistake is setting `exp` to `Date.now() + 3600000`, which is milliseconds, so the token appears to expire tens of thousands of years from now. See our guide to [debugging JWT verification errors](/guides/debug-jwt-verification-errors) for more on token expiry.

For APIs, document the unit explicitly. Even better, include it in the field name: `created_at_ms` leaves no room for doubt.

## Quick reference

- **10 digits** means seconds; **13 digits** means milliseconds.
- A date in **January 1970** means you passed seconds where milliseconds were expected.
- A date **tens of thousands of years from now** means the opposite.
- A result **off by a whole number of hours** means a time-zone conversion problem, not a wrong timestamp.
- **Store UTC**, display local, and keep IANA zone names for recurring events.
- Use **64-bit** storage to stay clear of 2038.

Paste any timestamp into the [Timestamp Converter](/tools/timestamp-converter) to see it in UTC, in your local time and as relative time ("3 days ago"), or to turn a date back into epoch seconds and milliseconds. The conversion runs in your browser.
