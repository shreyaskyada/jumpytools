export const TARGET_FORMATS = [
  { value: 'image/jpeg', label: 'JPEG', ext: 'jpg' },
  { value: 'image/png', label: 'PNG', ext: 'png' },
  { value: 'image/webp', label: 'WebP', ext: 'webp' },
];

export const TOOL_METADATA = {
  title: 'Image Converter',
  description: 'Convert JPEG, PNG, WebP, and BMP images to JPEG, PNG, or WebP in your browser, with a live before-and-after size comparison.',
  slug: 'image-converter',
  category: 'image-tools',
  fullWidth: true,
};

export const TOOL_ABOUT = [
  'The Image Converter changes an image from one file format to another in your browser. It accepts JPEG, PNG, WebP, and BMP files and converts them to JPEG, PNG, or WebP, showing the original and converted versions side by side with their file sizes so you can see exactly what the conversion did.',
  'How conversion works:',
  'The image is decoded by your browser, drawn onto an HTML canvas at its original resolution, and then re-encoded in the format you choose using the browser\'s own encoders. Because the conversion happens locally, there is no upload and no waiting in a queue, and the result is ready to download immediately.',
  'Choosing the right format:',
  'JPEG is the best choice for photographs. It uses lossy compression tuned to how people perceive detail, giving small files with little visible quality loss, but it does not support transparency and slowly degrades every time it is re-saved. PNG is lossless and supports transparency, which makes it ideal for screenshots, logos, diagrams, and anything with sharp edges or text; photographs saved as PNG are usually much larger than JPEGs. WebP, developed by Google, supports both lossy and lossless compression plus transparency, and typically produces files 25–35% smaller than JPEG or PNG at similar quality. Every modern browser supports WebP, which makes it a good default for websites.',
  'Common conversions and what to expect:',
  'PNG to JPEG shrinks photographic images dramatically, but any transparent areas are filled with white because JPEG has no transparency. JPEG to PNG will not restore detail lost to JPEG compression and usually makes the file larger; only do it when a tool specifically requires PNG. PNG or JPEG to WebP is the most useful conversion for web performance, since it reduces page weight without changing dimensions. BMP files are uncompressed and very large, so converting them to PNG keeps every pixel while cutting the size substantially.',
  'Metadata and limits:',
  'Re-encoding through a canvas removes most embedded metadata, including EXIF data such as camera model and GPS location, which is a useful privacy side effect when sharing photos. Very large images are limited by your device\'s memory; if a huge photo fails to convert, reduce its dimensions first. To reduce file size without changing format, use the Image Compressor instead.',
];

export const TOOL_FAQS = [
  {
    question: 'Which formats can I convert to and from?',
    answer: 'You can upload JPEG, PNG, WebP, or BMP images and convert them to JPEG, PNG, or WebP.',
  },
  {
    question: 'What happens to transparency when converting to JPEG?',
    answer: 'JPEG does not support transparency, so transparent areas are filled with a white background. Use PNG or WebP to keep transparency.',
  },
  {
    question: 'Should I use WebP for my website?',
    answer: 'Usually yes. WebP files are typically 25–35% smaller than equivalent JPEG or PNG files and are supported by all modern browsers, which speeds up page loading.',
  },
  {
    question: 'Will converting JPEG to PNG improve quality?',
    answer: 'No. Detail lost during JPEG compression cannot be recovered. Converting to PNG simply stores the already-compressed image losslessly, usually making the file larger.',
  },
  {
    question: 'Does conversion remove EXIF and GPS data?',
    answer: 'Yes, for the most part. The image is redrawn on a canvas and re-encoded, which drops embedded metadata such as camera details and location.',
  },
  {
    question: 'Are my images uploaded to a server?',
    answer: 'No. Decoding and encoding happen in your browser, so your images stay on your device.',
  },
];
