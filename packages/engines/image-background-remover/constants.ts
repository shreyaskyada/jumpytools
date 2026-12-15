export const TOOL_METADATA = {
  title: 'Image Background Remover',
  description:
    'Remove image backgrounds instantly using AI, 100% client-side. No uploads, no sign-ups. Supports JPEG, PNG, WebP. Download transparent PNG results.',
  slug: 'image-background-remover',
  category: 'image-tools',
  fullWidth: true,
};

export const TOOL_ABOUT = [
  'The Image Background Remover is a powerful, browser-native AI tool that instantly removes backgrounds from any photograph or graphic. Powered by an ONNX machine learning model running entirely inside your browser, it delivers professional-grade cutouts without uploading a single pixel to any server. Simply drag and drop your image, and the tool isolates the subject with precision, producing a clean transparent PNG ready for download.',
  'How Client-Side AI Background Removal Works:',
  'Unlike traditional cloud-based background removal services, this tool loads a compact neural network model directly into your browser using WebAssembly and ONNX Runtime. When you upload an image, the model performs semantic segmentation locally on your device, classifying each pixel as foreground or background. The background pixels are set to transparent, and the result is rendered as a high-quality PNG with an alpha channel. The first time you use the tool, your browser downloads the model files once and caches them; after that, the entire pipeline runs in your browser tab and your image itself is never sent over the network.',
  'Common Use Cases for Background Removal:',
  '- Product Photography: Clean up e-commerce product shots by removing cluttered studio backgrounds, creating consistent white or transparent backdrops that meet marketplace listing requirements for Amazon, Shopify, eBay, and Etsy stores.',
  '- Profile Pictures and Headshots: Quickly isolate portraits from busy backgrounds for LinkedIn profiles, social media avatars, ID photos, team pages, and professional bios without needing expensive photo editing software.',
  '- Marketing and Design Materials: Extract subjects from photographs for use in flyers, presentations, social media graphics, banner ads, and composite images. Combine cutouts with new backgrounds or gradients in any design tool.',
  '- Privacy and Data Security: Because all processing happens locally in your browser, your images are never transmitted over the internet, stored on external servers, or accessible to third parties. This makes the tool ideal for sensitive images such as personal photos, confidential product prototypes, medical images, or proprietary design assets.',
];

export const TOOL_FAQS = [
  {
    question: 'How does the background removal work without uploading my image?',
    answer:
      'The tool loads a compact AI model (ONNX neural network) directly into your browser using WebAssembly. When you select an image, the model runs semantic segmentation locally on your device, classifying each pixel as foreground or background. No image data ever leaves your browser.',
  },
  {
    question: 'What image formats are supported?',
    answer:
      'You can upload JPEG, PNG, WebP, GIF, and BMP images. The processed result is always exported as a transparent PNG file, which preserves the highest quality alpha channel for the removed background.',
  },
  {
    question: 'Is this tool completely free to use?',
    answer:
      'Yes. The Image Background Remover is 100% free with no usage limits, watermarks, or sign-up requirements. Because processing happens entirely on your device, there are no server costs associated with each image processed.',
  },
  {
    question: 'How does the quality compare to paid background removal tools?',
    answer:
      'The underlying AI model produces results comparable to many commercial tools for standard use cases like portraits, product photos, and simple compositions. For extremely complex scenes with fine hair details or semi-transparent objects, dedicated cloud services may offer slightly better edge refinement, but for the vast majority of everyday use cases, the results are excellent.',
  },
  {
    question: 'Is there a file size limit?',
    answer:
      'The tool accepts images up to 20MB. Since processing happens in your browser using your device\'s RAM and GPU, very large images (above 10MP) may take longer to process on older devices. Standard smartphone and DSLR photos are handled comfortably.',
  },
  {
    question: 'Does the tool work offline after the page loads?',
    answer:
      'The AI model files are downloaded when you first use the tool and may be cached by your browser. After the initial model download, subsequent uses can work with limited or no connectivity, depending on your browser\'s cache settings.',
  },
];

// Practical, tool-specific content rendered by the web ToolLayout ("How to use", "Examples",
// "Common problems"). Deterministic example outputs were produced by this engine.
export const TOOL_GUIDE = {
  "steps": [
    "Drop a JPEG, PNG or WebP photo onto the upload area.",
    "Wait while the AI model loads (only slow the first time, while it downloads and is cached) and processes the image.",
    "Compare Original and Background Removed side by side.",
    "Click Download PNG to save the cut-out with a transparent background."
  ],
  "examples": [
    {
      "title": "A product photo for an online shop",
      "input": "Sneaker photographed on a cluttered desk (JPEG)",
      "output": "A transparent PNG containing only the sneaker",
      "explanation": "Place the cut-out on a plain white or brand-colored background for consistent product listings."
    },
    {
      "title": "A profile picture",
      "input": "Portrait with a busy office background",
      "output": "A transparent PNG of the person",
      "explanation": "Add a solid color or blurred background in any editor for a clean, consistent headshot."
    }
  ],
  "pitfalls": [
    {
      "problem": "Fine hair or fur edges look rough",
      "fix": "Use a photo with good lighting and clear contrast between subject and background. Very fine details are the hardest part for any automatic tool."
    },
    {
      "problem": "The transparent background turns white or black elsewhere",
      "fix": "Keep the result as PNG (or WebP). Saving it as JPEG discards transparency."
    },
    {
      "problem": "The first image takes a long time",
      "fix": "The first run downloads the AI model, which is then cached by your browser. Later images process much faster, and the image itself is never uploaded."
    }
  ]
};
