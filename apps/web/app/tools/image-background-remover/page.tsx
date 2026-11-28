import { Metadata } from 'next';
import { ImageBackgroundRemoverTool } from '@/modules/tools/image-background-remover/ImageBackgroundRemoverTool';
import { TOOL_METADATA } from '@repo/engines/image-background-remover';
import { SITE_URL } from '@/config/site';

export const metadata: Metadata = {
  title: `Image Background Remover Online - Free & Instant | Jumpytools`,
  description: `Remove image backgrounds instantly using AI, 100% client-side. No uploads, no sign-ups. Supports JPEG, PNG, WebP. Download transparent PNG results.`,
  keywords: ['background remover', 'remove background', 'remove image background', 'transparent background', 'background eraser', 'remove bg', 'background removal tool'],
  alternates: {
    canonical: `${SITE_URL}/tools/image-background-remover`,
  },
  openGraph: {
    title: `Image Background Remover Online - Free & Instant | Jumpytools`,
    description: `Remove image backgrounds instantly using AI, 100% client-side. No uploads, no sign-ups.`,
    url: `${SITE_URL}/tools/image-background-remover`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Image Background Remover Online - Free & Instant | Jumpytools`,
    description: `Remove image backgrounds instantly using AI, 100% client-side. No uploads, no sign-ups.`,
  },
};

export default function Page() {
  return <ImageBackgroundRemoverTool />;
}
