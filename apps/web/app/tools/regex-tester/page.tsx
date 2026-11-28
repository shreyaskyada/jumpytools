import { Metadata } from 'next';
import { RegexTesterTool } from '@/modules/tools/regex-tester/RegexTesterTool';
import { TOOL_METADATA } from '@repo/engines/regex-tester';
import { SITE_URL } from '@/config/site';

export const metadata: Metadata = {
  title: `Regex Tester Online - Test Regular Expressions | Jumpytools`,
  description: `Free online regex tester. Test and debug regular expressions with real-time matching, capture groups, and pattern explanations. 100% client-side.`,
  keywords: [
    'regex tester',
    'regex online',
    'regular expression tester',
    'regex debugger',
    'regex matcher',
    'test regex',
    'regex pattern tester',
    'regex capture groups',
    'javascript regex',
    'regex validator',
  ],
  alternates: {
    canonical: `${SITE_URL}/tools/${TOOL_METADATA.slug}`,
  },
  openGraph: {
    title: `Regex Tester Online - Test Regular Expressions | Jumpytools`,
    description: `Free online regex tester. Test and debug regular expressions with real-time matching, capture groups, and pattern explanations. 100% client-side.`,
    url: `${SITE_URL}/tools/${TOOL_METADATA.slug}`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Regex Tester Online - Test Regular Expressions | Jumpytools`,
    description: `Free online regex tester. Test and debug regular expressions with real-time matching, capture groups, and pattern explanations. 100% client-side.`,
  },
};

export default function Page() {
  return <RegexTesterTool />;
}
