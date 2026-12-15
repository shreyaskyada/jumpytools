A data URI puts an image directly inside your HTML, CSS or JSON as text, so the browser does not have to make a separate request for it. It looks like this:

```
data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==
```

That string is a complete 1×1 pixel PNG. Inlining can make a page load faster, or it can make the page noticeably slower, depending on the image and where you put it. This guide explains how Base64 encoding works, what it really costs, and when inlining is worth it. To try it with your own files, use the [Base64 Image Converter](/tools/base64-image-converter).

## How Base64 works

Images are binary data: arbitrary bytes, many of which are not printable characters. Base64 represents binary data using only 64 safe characters (`A–Z`, `a–z`, `0–9`, `+` and `/`), so it can travel anywhere text can.

It works in groups of three bytes:

1. Take 3 bytes, which is 24 bits.
2. Split them into four 6-bit groups.
3. Map each 6-bit value (0–63) to one character of the alphabet.

The text `Man` (bytes `4D 61 6E`) becomes `TWFu`. If the input length is not a multiple of three, the output is padded with `=`, which is why many Base64 strings end in `=` or `==`. For example, `hello` encodes to `aGVsbG8=`.

### The 33% size overhead

Every 3 bytes become 4 characters, so **Base64 output is about 33% larger than the original file**:

| Original image | Base64 length |
|---|---|
| 1.5 KB icon | about 2 KB |
| 30 KB photo thumbnail | about 40 KB |
| 300 KB hero image | about 400 KB |

Gzip and Brotli compression on your server recover only part of this overhead, because the image data inside is already compressed.

## Anatomy of a data URI

```
data:[<media type>][;base64],<data>
```

- **`data:`** is the scheme.
- **Media type**, such as `image/png`, `image/jpeg`, `image/webp`, `image/svg+xml` or `image/gif`. If it is wrong, the browser may refuse to render the image.
- **`;base64`** says the data is Base64-encoded. Without it, the data is treated as percent-encoded text, which is useful for SVG (see below).
- **The data** follows the comma.

You can use a data URI anywhere a URL is accepted:

```html
<img src="data:image/png;base64,iVBORw0KGgo..." alt="Logo" width="32" height="32">
```

```css
.icon { background-image: url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0i..."); }
```

## When inlining helps

### Very small images

Each separate image costs a request. With HTTP/1.1, browsers open only about six connections per domain, so dozens of tiny icons queue behind each other. For images of a few kilobytes or less, the request overhead can outweigh the 33% size cost.

Build tools reflect this: **Vite inlines assets smaller than 4 KB by default** (`build.assetsInlineLimit`), and webpack's asset modules default to 8 KB.

### Critical above-the-fold images

A tiny logo or a blurred placeholder inlined in the HTML appears in the first paint, without waiting for a second round-trip. The "blur-up" technique used by Next.js and Gatsby, which shows a tiny blurred image while the real one loads, relies on a Base64 placeholder of a few hundred bytes.

### Self-contained files

Data URIs are useful when a file must work on its own:

- a single-file HTML report or export that people download or email as an attachment;
- an SVG that embeds a raster image;
- test fixtures and code samples where a separate image file would be inconvenient;
- JSON APIs that must return an image inline, such as a generated QR code or a signature capture.

## When inlining hurts

### Large images

A 300 KB image becomes 400 KB of text inside your HTML or CSS. That text must be downloaded and parsed before the browser can finish rendering. A separate image file, by contrast, loads in parallel and does not block the page.

### Caching

A separate image file is cached once and reused on every page. An inlined image is downloaded again **every time the file that contains it changes**. Inline a logo into your HTML, and every page view re-downloads the logo as part of the HTML.

The same applies to CSS. Inlining images makes your stylesheet bigger, and the stylesheet is **render-blocking**: nothing appears on screen until it has downloaded.

### HTTP/2 and HTTP/3 reduce the benefit

Modern protocols send many requests over a single connection, so the "too many requests" argument is much weaker than it was in 2012. For most sites today, only genuinely tiny images are worth inlining.

### Email

Many major email clients, including Gmail, do not display Base64 data-URI images in HTML emails. For email, host images on a server or attach them with `Content-ID` (CID) references.

### Lazy loading does not apply

`loading="lazy"` cannot delay an image whose bytes are already in the HTML. Every inlined image costs bytes up front, even if it is far below the fold.

## SVG: skip Base64

SVG is already text, so Base64-encoding it *adds* 33% for no reason. Percent-encode it instead:

```css
.icon {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2L2 22h20z'/%3E%3C/svg%3E");
}
```

Only a few characters need encoding (`<`, `>`, `#`, `%` and double quotes if the attribute uses them). The result is smaller than Base64 and still readable. For SVG used in HTML, an inline `<svg>` element is often simpler still.

## A practical decision rule

| Situation | Recommendation |
|---|---|
| Icon or placeholder under ~4 KB | Inline it (or use an SVG sprite) |
| Image needed for first paint, under ~10 KB | Consider inlining |
| Photos, hero images, anything over ~10 KB | Separate file, compressed, with caching |
| Image reused on many pages | Separate file (cache once) |
| HTML email | Hosted image or CID attachment |
| Single-file export or fixture | Inline |

Whatever you decide, **compress first**. Inlining an unoptimised 200 KB PNG makes everything worse. Run images through the [Image Compressor](/tools/image-compressor), and consider WebP, before encoding them. Our guide to [choosing JPEG, PNG or WebP](/guides/jpeg-png-webp-guide) explains how.

## Decoding Base64 back to an image

Sometimes you need to go the other way: an API returned a Base64 string, a database column holds an encoded image, or you found a data URI in a stylesheet and want to see what it is. Common issues when decoding:

- **Missing prefix.** A raw Base64 string has no `data:image/png;base64,` prefix, so its type must be detected from its first bytes. PNGs start with `iVBORw0KGgo`, JPEGs with `/9j/`, GIFs with `R0lGOD`, and WebP files with `UklGR`.
- **URL-safe Base64.** Some systems use `-` and `_` instead of `+` and `/`, and drop the `=` padding. This "Base64URL" variant must be converted back before a standard decoder can read it.
- **Line breaks.** MIME-encoded Base64 wraps lines at 76 characters. Most decoders ignore whitespace, but some do not.

The [Base64 Image Converter](/tools/base64-image-converter) handles both directions. Drop in an image or video to get a ready-to-paste data URI, `<img>` tag or CSS snippet, or paste a Base64 string to preview the media and download it as a file. All encoding and decoding happens locally in your browser.

## Summary

- Base64 turns binary data into text and makes it **about 33% larger**.
- Inlining saves a request but **gives up caching and parallel loading**.
- Inline only **tiny, critical** images. Serve everything else as compressed, cacheable files.
- For **SVG**, use percent-encoding or inline `<svg>`, not Base64.
- Do not rely on data-URI images in **email**.
