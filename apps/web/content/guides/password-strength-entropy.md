"Use at least 8 characters, one uppercase letter, one number and one symbol." Rules like this produced a generation of passwords like `Password1!`, which meets every requirement and is among the first guesses any cracking tool tries. Password strength is not about which character types appear. It is about how many guesses an attacker needs to find the password.

This guide explains how that is measured, how long cracking really takes, why length matters more than complexity, and how to choose passwords that are both strong and practical. When you need a password, the [Password Generator](/tools/password-generator) creates one with your browser's cryptographically secure random number generator.

## Strength is measured in guesses

An attacker who steals a database of password hashes does not "decrypt" anything. They guess: they take a candidate password, hash it, and compare the result with the stolen hashes, billions of times per second. A password is strong when the number of plausible guesses is so large that the attacker gives up first.

For a **randomly generated** password, that number is easy to calculate:

```
possible passwords = (size of character set) ^ (length)
```

It is usually expressed as **bits of entropy**, the base-2 logarithm of that number:

```
entropy = length × log2(character set size)
```

Each extra bit doubles the number of guesses. A 40-bit password needs about a trillion guesses to exhaust, and an 80-bit password needs about a trillion *trillion*.

### Character sets

| Characters used | Set size | Bits per character |
|---|---|---|
| Digits only | 10 | 3.3 |
| Lowercase letters | 26 | 4.7 |
| Upper and lowercase | 52 | 5.7 |
| Letters and digits | 62 | 5.95 |
| Letters, digits and 29 symbols | 91 | 6.5 |

Adding symbols raises the value of each character from 5.95 to 6.5 bits, about 9% more. Adding **one more character** to the length adds a full 5.95 to 6.5 bits. That is the whole argument for length over complexity in one table.

## How long does cracking take?

The table below assumes an offline attack at **10 billion guesses per second**. That is a realistic rate for a GPU rig against a fast hash such as unsalted MD5 or SHA-256. "Time" is the average time to find a *randomly generated* password, which is half of the full search space.

| Password (random) | Entropy | Average time to crack |
|---|---|---|
| 6-digit PIN | 19.9 bits | Instant |
| 8 lowercase letters | 37.6 bits | About 10 seconds |
| 8 letters and digits | 47.6 bits | About 3 hours |
| 8 characters, all 91 types | 52.1 bits | About 3 days |
| 4 random dictionary words (Diceware) | 51.7 bits | About 2 days |
| 6 random dictionary words (Diceware) | 77.5 bits | About 350,000 years |
| 12 characters, all 91 types | 78.1 bits | About 500,000 years |
| 16 letters and digits | 95.3 bits | About 75 billion years |
| 16 characters, all 91 types | 104.1 bits | Far longer than the age of the universe |

Three conclusions:

1. **Eight characters is no longer enough**, even with every character type.
2. **Going from 8 to 12 characters** takes cracking time from days to hundreds of millennia.
3. **At 16 random characters**, the password is no longer the weak point. Phishing, malware and password reuse are.

If the site stores passwords properly, with a slow function like bcrypt or Argon2id, the attacker's rate drops from billions of guesses per second to thousands, and every time in this table grows by a factor of a million or more. You cannot know how a site stores your password, so assume the worst case. (Our guide to [hash functions](/guides/md5-vs-sha256) explains why fast hashes are dangerous for passwords.)

## Why human-chosen passwords are weaker than they look

The entropy formula only applies to passwords chosen **at random**. Passwords chosen by people follow patterns, and cracking tools exploit every one of them:

- **Dictionary words and names**, in many languages, plus every password from past breaches (billions of them are publicly available).
- **Predictable substitutions:** `P@ssw0rd`, `S3cur1ty`. Cracking rules try `a→@`, `o→0`, `e→3` and `s→$` automatically.
- **Predictable structure:** a capital letter at the start, then digits and a symbol at the end: `Summer2024!`.
- **Keyboard walks:** `qwerty`, `1qaz2wsx`, `zxcvbnm`.
- **Personal information:** names, birthdays, pets, and sports teams, which are often found on social media.

`Tr0ub4dor&3` *looks* like 11 random characters (about 72 bits), but because it is a dictionary word with common substitutions it has closer to 28 bits, as the famous xkcd comic "Password Strength" pointed out. A password checker that only counts character types cannot see this. The only way to get the entropy in the table is **true randomness**.

## Length beats complexity: passphrases

A passphrase is several words chosen **at random** from a word list. The Diceware method uses dice and a list of 7,776 words (6^5), giving about 12.9 bits per word:

```
correct horse battery staple        → 4 words ≈ 52 bits
crater mosaic pelican tundra lazily  → 5 words ≈ 65 bits
```

Six random words give about 77 bits, comparable to a 12-character random password, and they are far easier to type and remember.

The key word is *random*. A sentence you make up yourself, a song lyric or a famous quote is not random, and attackers have lists of those too.

**When to use which:**

- **Passphrase** for the few passwords you must type or remember: your password manager's master password, your computer login, your phone.
- **Random generated password** (16 or more characters) for everything else, stored in a password manager. You never type or remember these.

## Current recommendations (NIST SP 800-63B)

NIST's digital identity guidelines, which many organisations follow, moved away from complexity rules years ago. The current guidance:

- **Length matters most.** At least 15 characters when the password is the only thing protecting an account, and at least 8 when it is combined with another factor. Systems should accept at least 64 characters.
- **No composition rules.** Do not *require* a mix of character types. That produces `Password1!`.
- **No forced periodic changes.** Change a password only when there is evidence of compromise. Forced rotation leads to `Summer2024!` → `Autumn2024!`.
- **Check against breached passwords.** Reject passwords that appear in known breach lists.
- **Allow paste** so password managers work.

## The habits that matter more than any single password

1. **Use a unique password for every account.** Reuse is the biggest real-world risk. When one site is breached, attackers try the same email and password on every other site ("credential stuffing"). A strong password reused everywhere is only as safe as the weakest site's security.
2. **Use a password manager.** It is the only practical way to have hundreds of unique random passwords. Bitwarden, 1Password, KeePassXC and the managers built into browsers and operating systems all work.
3. **Turn on multi-factor authentication**, preferably passkeys or an authenticator app rather than SMS, for email, banking and your password manager.
4. **Protect your email account** above everything else. Whoever controls your email can reset every other password.

## Generating a strong password

A good generator must use a **cryptographically secure** random source (`crypto.getRandomValues` in browsers), not `Math.random()`, and must pick each character independently and uniformly.

The [Password Generator](/tools/password-generator) does this entirely in your browser:

- Choose a **length from 6 to 64** characters. Pick 16 or more for important accounts.
- Include **uppercase, lowercase, numbers and symbols** as the site allows. If a site rejects symbols, make the password longer instead: 16 letters and digits is still about 95 bits.
- The strength meter is a quick guide based on length and character variety. For a generated password, the entropy table above gives the precise picture.

The password is generated on your device and never sent over the network. Copy it straight into your password manager.

## Summary

- Strength means **number of guesses**, measured in bits of entropy.
- **Length** adds more strength than symbols do.
- Human-chosen passwords are **much weaker than they look**. Only random passwords reach their theoretical strength.
- Use **random passphrases** for the passwords you must remember, and **16+ random characters** in a password manager for everything else.
- **Never reuse passwords**, and turn on multi-factor authentication.
