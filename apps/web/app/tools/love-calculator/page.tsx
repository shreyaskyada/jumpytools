import { Metadata } from 'next';
import { LoveCalculatorTool } from '@/modules/tools/love-calculator/LoveCalculatorTool';
import { TOOL_METADATA } from '@repo/engines/love-calculator';
import { SITE_URL } from '@/config/site';

export const metadata: Metadata = {
  title: `${TOOL_METADATA.title} Online - Free & Instant | Jumpytools`,
  description: TOOL_METADATA.description,
  // Entertainment page: kept out of search results so it does not dilute the site's content quality.
  robots: { index: false, follow: true },
  alternates: {
    canonical: `${SITE_URL}/tools/${TOOL_METADATA.slug}`,
  },
  openGraph: {
    title: `${TOOL_METADATA.title} Online - Free & Instant | Jumpytools`,
    description: TOOL_METADATA.description,
    url: `${SITE_URL}/tools/${TOOL_METADATA.slug}`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${TOOL_METADATA.title} Online - Free & Instant | Jumpytools`,
    description: TOOL_METADATA.description,
  },
};

export default function Page() {
  return <LoveCalculatorTool />;
}
