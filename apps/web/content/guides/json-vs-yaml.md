JSON and YAML describe the same kind of data: nested maps, lists, strings, numbers, booleans and nulls. Almost any JSON document can be written as YAML and back again. The real difference is who the format is designed for. JSON is optimised for programs exchanging data, and YAML is optimised for people editing files by hand. That one difference explains nearly every trade-off between them.

This guide compares the two side by side, covers the YAML behaviours that cause real production bugs, and gives a simple rule for choosing between them.

## The same data in both formats

Here is a small service configuration in JSON:

```json
{
  "service": "billing-api",
  "replicas": 3,
  "debug": false,
  "ports": [8080, 9090],
  "database": {
    "host": "db.internal",
    "timeout_seconds": 5
  }
}
```

And the same data in YAML:

```yaml
# Billing API deployment settings
service: billing-api
replicas: 3
debug: false
ports:
  - 8080
  - 9090
database:
  host: db.internal
  timeout_seconds: 5
```

The YAML version has no braces, brackets or quotes, and it has a comment. Indentation defines the structure, much as it does in Python.

## Side-by-side comparison

| | JSON | YAML |
|---|---|---|
| Structure defined by | Braces `{}` and brackets `[]` | Indentation (spaces only, no tabs) |
| Comments | Not allowed | `# like this` |
| Quotes around strings | Always required (double quotes) | Usually optional |
| Multi-line strings | Must use `\n` escapes | Block scalars with `\|` and `>` |
| Multiple documents per file | No | Yes, separated by `---` |
| Reuse / references | No | Anchors `&name` and aliases `*name` |
| Parsing speed | Very fast, built into every language | Slower, needs a library |
| Specification size | A few pages (RFC 8259) | Over 80 pages (YAML 1.2) |
| Typical use | APIs, data storage, machine-generated files | Config files, CI pipelines, Kubernetes, Ansible |

## Where JSON wins

### It is unambiguous

JSON's grammar is tiny. A string is always in double quotes, `true` is always a boolean, and `"true"` is always a string. Two different JSON parsers will almost always produce the same result from the same input. That predictability is why JSON is the default for APIs, where one program writes the data and a different program, possibly in another language, reads it.

### It is everywhere and fast

Every mainstream language ships a JSON parser in its standard library, and browsers parse JSON natively with `JSON.parse`. JSON parsing is also much faster than YAML parsing, which matters when you handle thousands of API responses per second.

### It is safe to parse

A JSON parser only ever builds plain data structures. Some YAML libraries can construct arbitrary objects from tags in the document, as described below. JSON has no equivalent risk.

## Where YAML wins

### Comments

This is the main reason configuration files use YAML. Being able to write `# raised from 2 to 3 after the March outage` next to a value is worth a lot in a file that a team maintains for years. JSON has no comment syntax at all.

### Less noise when editing by hand

No quotes, no commas, no closing brackets to match. You cannot get a trailing comma error in YAML, which is the most common JSON mistake (see our guide to [common JSON syntax errors](/guides/json-syntax-errors)).

### Multi-line text

YAML's block scalars make long text readable:

```yaml
script: |
  npm ci
  npm run build
  npm test
```

The `|` keeps line breaks exactly as written. The `>` "folds" lines into one long line, which is useful for long descriptions. In JSON, the same script would have to be `"npm ci\nnpm run build\nnpm test"`.

### Reuse with anchors

```yaml
defaults: &defaults
  timeout: 30
  retries: 3

production:
  <<: *defaults
  retries: 5
```

`&defaults` names a block and `*defaults` reuses it. (The `<<` merge key comes from YAML 1.1 and is widely supported but not part of YAML 1.2, so check that your parser handles it.)

## The YAML pitfalls that cause real bugs

YAML's freedom from quotes comes at a cost: the parser has to *guess* the type of every unquoted value. Most of the famous YAML bugs come from guessing wrong.

### The "Norway problem"

```yaml
countries:
  - GB
  - FR
  - NO
```

In YAML 1.1, which is still the default in widely used libraries such as PyYAML, the words `yes`, `no`, `on`, `off`, `y` and `n` (in any capitalisation) are booleans. The list above parses as `["GB", "FR", false]`, and Norway disappears from your data. YAML 1.2 (2009) reduced booleans to `true` and `false`, but many tools still follow 1.1 rules.

**Fix:** quote any string that could be read as something else: `- "NO"`.

### Numbers that are not numbers

```yaml
version: 1.10
zip: 01234
port_mapping: 22:22
```

- `1.10` becomes the float `1.1`, so your version string has lost a digit.
- `01234` is read as an **octal** number (668) by YAML 1.1 parsers.
- `22:22` is a base-60 number (1342) in YAML 1.1. This has broken Docker Compose port mappings, which is why the Compose documentation tells you to quote them.

**Fix:** quote version numbers, postal codes, phone numbers, IDs, port mappings and anything else that only *looks* numeric: `version: "1.10"`.

### Indentation errors that still parse

A misplaced indent in JSON is harmless, because braces define the structure. In YAML, indentation *is* the structure, so an extra two spaces can silently move a key into a different object, and the file still parses. Tabs are not allowed for indentation at all and cause an error.

**Fix:** use an editor with YAML support and indentation guides, and validate files in CI. A useful trick is to convert the YAML to JSON and look at the result, because the braces make it obvious where each key ended up.

### Unsafe loading

PyYAML's `yaml.load()` with its full loader, and similar functions in other languages, can build arbitrary language objects from tags like `!!python/object`. Loading untrusted YAML this way can lead to remote code execution.

**Fix:** always use the safe loader (`yaml.safe_load()` in Python), and never load YAML from users with a full loader.

## YAML is (almost) a superset of JSON

YAML 1.2 was designed so that valid JSON is also valid YAML. This means you can paste a JSON snippet into a YAML file and it will parse:

```yaml
service: billing-api
ports: [8080, 9090]
database: {"host": "db.internal", "timeout_seconds": 5}
```

This "flow style" is handy for short lists, and it is also a safe way to write values whose types you want to be explicit. (There are a few edge cases, such as duplicate keys and some escape sequences, where real YAML parsers differ from JSON parsers, so do not rely on this for untrusted input.)

## Converting between them

- **YAML → JSON** loses comments and anchors (anchors are expanded into copies). Everything else carries over.
- **JSON → YAML** is lossless, but a careful converter quotes strings like `"no"`, `"1.10"` and `"01234"` so they keep their types.

After converting, always check the result. If you convert YAML to JSON, paste the output into the [JSON Formatter](/tools/json-formatter). The tree view makes it easy to confirm that every value has the type you expected, for example that `NO` is still a string.

## Which one should you use?

Use **JSON** when:

- Programs write the data and programs read it (APIs, webhooks, message queues, caches).
- You need maximum interoperability between languages.
- The data comes from untrusted sources.
- Performance matters.

Use **YAML** when:

- People edit the file by hand and need comments (application config, CI/CD pipelines, Kubernetes manifests, Ansible playbooks).
- The tool you are configuring expects YAML, such as GitHub Actions, GitLab CI, Docker Compose or Helm. In that case the choice is made for you.

And if you choose YAML, quote anything ambiguous, use a safe loader, and validate in CI. Those three habits prevent nearly all YAML-specific bugs.

## Summary

JSON is strict, simple and predictable, which makes it ideal for data exchanged between programs. YAML is flexible and readable, which makes it ideal for configuration that people maintain. Most of YAML's problems come from unquoted values being converted to unexpected types, so when in doubt, quote the value.
