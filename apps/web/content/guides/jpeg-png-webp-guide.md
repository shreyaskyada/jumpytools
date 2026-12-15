Images are usually the heaviest part of a web page. On a typical site they make up a large share of the bytes downloaded, and an oversized hero image is one of the most common reasons a page fails Google's Largest Contentful Paint (LCP) target. Picking the right format and compression level is often the cheapest performance win available.

This guide explains how JPEG, PNG and WebP differ, which one to use for each kind of image, what quality setting to choose, and the other things (dimensions, metadata) that matter as much as the format. To apply it, use the [Image Converter](/tools/image-converter) to change formats and the [Image Compressor](/tools/image-compressor) to reduce file size. Both run in your browser, so your photos are never uploaded.

## Lossy vs lossless

Every image format uses one of two kinds of compression:

- **Lossless** compression keeps every pixel exactly. Decompress the file and you get back exactly what you saved. PNG is lossless.
- **Lossy** compression throws away detail that the human eye is unlikely to notice, in exchange for much smaller files. JPEG is lossy. WebP supports both modes.

Lossy compression is ideal for photographs, where pixel-perfect accuracy is not visible. It is bad for sharp edges and text, where its artefacts are obvious: halos around letters and blocky smudges in flat colour areas.

## The formats at a glance

| | JPEG | PNG | WebP |
|---|---|---|---|
| Compression | Lossy | Lossless | Lossy or lossless |
| Transparency | No | Yes | Yes |
| Animation | No | No (APNG aside) | Yes |
| Best for | Photos | Screenshots, logos, UI, text | Almost everything on the web |
| Browser support | Universal | Universal | All modern browsers |
| Typical size for a photo | Baseline | 3–10× larger than JPEG | About 25–35% smaller than JPEG |

### JPEG

JPEG (1992) is still the most widely supported image format in existence. It compresses photographs well by dividing the image into 8×8 pixel blocks and discarding high-frequency detail within each block.

**Use it for:** photos when you need maximum compatibility, such as email, older software, or uploads to systems that only accept JPEG.

**Avoid it for:** screenshots, text, logos, line art, and anything that needs transparency. JPEG has no alpha channel, so transparent areas turn into a solid colour (usually black or white) when converted.

### PNG

PNG is lossless and supports full transparency. It compresses large areas of identical colour very efficiently, which is why screenshots and UI graphics are often *smaller* as PNG than as JPEG, and they look perfect.

**Use it for:** screenshots, diagrams, logos, icons, images containing text, and anything that needs transparency and must remain pixel-exact.

**Avoid it for:** photographs. A 12-megapixel photo can be 15–25 MB as PNG, compared with 2–4 MB as a good JPEG.

### WebP

WebP, developed by Google, does both jobs. In lossy mode it typically produces files about 25–35% smaller than JPEG at the same visual quality. In lossless mode it is usually smaller than PNG. It supports transparency in both modes.

Every current browser supports WebP (Chrome, Edge, Firefox, Safari 14+ and their mobile versions), so for websites it is a safe default.

**Use it for:** almost any image on a website.

**Be careful with:** files leaving the web, such as email attachments, print shops, and older desktop software, which may not open WebP.

### What about AVIF?

AVIF is newer still and often compresses 20–30% better than WebP, especially at low bitrates. Browser support is now broad, but encoding is slow and tool support is less universal. A common approach is to serve AVIF with a WebP or JPEG fallback using the `<picture>` element:

```html
<picture>
  <source srcset="hero.avif" type="image/avif">
  <source srcset="hero.webp" type="image/webp">
  <img src="hero.jpg" alt="Product on a desk" width="1200" height="800">
</picture>
```

The browser uses the first format it supports.

## Choosing a format: a quick decision guide

1. **Does it need transparency?** Use WebP or PNG. Never JPEG.
2. **Is it a photograph or a complex, gradient-rich image?** Use WebP (lossy), or JPEG for maximum compatibility.
3. **Is it a screenshot, diagram, UI or text?** Use PNG, or lossless WebP. If the screenshot contains a lot of photographic content, lossy WebP at high quality is fine too.
4. **Is it a logo or icon?** If you have it as a vector, use **SVG**, which stays sharp at every size and is usually tiny. Otherwise use PNG or WebP.
5. **Is it going somewhere other than a website?** Use JPEG for photos and PNG for graphics. They open everywhere.

## Choosing a quality setting

For lossy formats, the quality setting (usually 0–100) controls the trade-off between size and fidelity. It is not linear. The last few points of quality cost a lot of bytes:

| Quality | Typical result |
|---|---|
| 90–100 | Visually lossless, but files are large. Rarely worth it on the web. |
| **75–85** | **The sweet spot for most photos.** Differences are very hard to see. |
| 60–75 | Fine for thumbnails and backgrounds; artefacts visible on close inspection. |
| Below 60 | Visible blockiness and colour banding. |

Start at **80** and compare the result side by side with the original at 100% zoom. If you cannot see a difference, try 70. The [Image Compressor](/tools/image-compressor) shows the original and compressed size, and the percentage saved, so you can find the lowest acceptable setting quickly.

Two things to know:

- **Quality numbers do not match between formats.** WebP at 80 is not the same as JPEG at 80. Compare the visual result, not the number.
- **Re-compressing a JPEG loses quality every time.** Always compress from the original file, not from a file that was already compressed.

PNG is lossless, so a quality slider does not apply to it. To make a PNG smaller, reduce its dimensions or convert it to WebP.

## Dimensions matter more than format

The biggest savings usually come from **not sending more pixels than the screen can show**. A photo straight from a phone camera is often 4000×3000 pixels. If it is displayed in an 800-pixel-wide column, four-fifths of its width is wasted, and in total about 96% of its pixels are never seen.

A good rule: resize images to **twice the largest size they are displayed at**, which keeps them sharp on high-density "retina" screens. For an image shown at 800 CSS pixels wide, export it at 1600 pixels. Halving an image's width and height cuts its pixel count, and roughly its file size, by about 75%.

For responsive sites, provide several sizes and let the browser choose:

```html
<img src="photo-800.webp"
     srcset="photo-800.webp 800w, photo-1600.webp 1600w, photo-2400.webp 2400w"
     sizes="(max-width: 800px) 100vw, 800px"
     alt="..." width="800" height="600">
```

Always include `width` and `height` attributes so the browser can reserve space and avoid layout shift, which affects Cumulative Layout Shift (CLS), another Core Web Vitals metric.

## Metadata and privacy

Photos from phones and cameras carry **EXIF metadata**: the camera model, the date and time and, often, the **GPS coordinates** where the photo was taken. Posting such a photo can reveal your home address.

When a browser-based tool re-encodes an image through the HTML canvas, as the Jumpytools compressor and converter do, EXIF metadata is not carried over to the output file. This removes location data and saves a few kilobytes. Browsers apply the EXIF orientation when drawing the image, so the result still appears the right way up.

## A practical workflow for web images

1. **Start from the original**, the highest-quality version you have.
2. **Resize** to about twice the maximum display size.
3. **Convert** photos to WebP (or JPEG), and keep screenshots and graphics as PNG or lossless WebP.
4. **Compress** lossy images at quality 75–85 and check the result visually.
5. **Serve** with `width` and `height` attributes, `loading="lazy"` for images below the fold, and long cache lifetimes.

You can do steps 2 to 4 without installing anything: convert with the [Image Converter](/tools/image-converter), then resize and compress with the [Image Compressor](/tools/image-compressor). For tiny icons you might inline instead of serving as files, see [when Base64 data URIs make sense](/guides/base64-images-data-uris).

## Summary

- **JPEG** for photos where compatibility matters most.
- **PNG** for screenshots, text, logos and pixel-exact transparency.
- **WebP** as the default for websites. It is smaller than both and supports transparency.
- **Quality 75–85** is the sweet spot for lossy images.
- **Resizing** to the displayed size usually saves more than changing the format.
- **Strip metadata** before publishing personal photos.
