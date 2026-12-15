import { Metadata } from 'next';
import { RegexTesterTool } from '@/modules/tools/regex-tester/RegexTesterTool';
import { TOOL_METADATA } from '@repo/engines/regex-tester';
import { SITE_URL } from '@/config/site';
import { isAiEnabled } from '@/lib/ai/config';

const description =
  'Free online regex tester with an AI regex generator. Test and debug regular expressions with real-time matching and capture groups, describe a pattern in plain English, or get any regex explained.';

export const metadata: Metadata = {
  title: `Regex Tester Online - Test Regular Expressions | Jumpytools`,
  description,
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
    'ai regex generator',
    'regex generator',
    'regex explainer',
    'explain regex',
  ],
  alternates: {
    canonical: `${SITE_URL}/tools/${TOOL_METADATA.slug}`,
  },
  openGraph: {
    title: `Regex Tester Online - Test Regular Expressions | Jumpytools`,
    description,
    url: `${SITE_URL}/tools/${TOOL_METADATA.slug}`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Regex Tester Online - Test Regular Expressions | Jumpytools`,
    description,
  },
};

export default function Page() {
  return <RegexTesterTool aiEnabled={isAiEnabled()} />;
}
