import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import Container from '@/components/layout/Container';
import { categories } from '@/config/categories';
import { SITE_URL, SITE_NAME } from '@/config/site';
import { getAllGuides } from '@/lib/guides';

const TITLE = 'Developer & Productivity Guides | Jumpytools';
const DESCRIPTION =
  'In-depth, practical guides on JSON, JWTs, regex, timestamps, UUIDs, hashing, passwords, image formats, colors and percentages — each paired with a free tool.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/guides` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/guides`, type: 'website', siteName: SITE_NAME },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

export default function GuidesIndexPage() {
  const all = getAllGuides();
  const grouped = categories
    .map((cat) => ({ cat, items: all.filter((g) => g.category === cat.id) }))
    .filter((x) => x.items.length > 0);

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Jumpytools Guides',
    numberOfItems: all.length,
    itemListElement: all.map((g, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: g.title,
      url: `${SITE_URL}/guides/${g.slug}`,
    })),
  };

  return (
    <Container className="py-10 flex-grow">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />

      <nav className="flex items-center gap-1.5 text-xs text-muted-foreground/80 mb-6 font-medium" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
        <span className="text-muted-foreground/45">/</span>
        <span className="text-foreground font-semibold" aria-current="page">Guides</span>
      </nav>

      <header className="max-w-3xl mb-10">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">Guides &amp; Tutorials</h1>
        <p className="mt-3 text-base md:text-lg text-muted-foreground leading-relaxed">
          Practical explanations of the formats and formulas behind our tools — why a JWT fails verification, which
          image format to pick, how strong a password really is. Every guide includes worked examples you can
          reproduce in the matching tool.
        </p>
      </header>

      {/* Jump links between categories */}
      {grouped.length > 1 && (
        <div className="mb-10 flex flex-wrap gap-2">
          {grouped.map(({ cat, items }) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors"
            >
              {cat.name} <span className="text-muted-foreground/60">({items.length})</span>
            </a>
          ))}
        </div>
      )}

      <div className="flex flex-col gap-12">
        {grouped.map(({ cat, items }) => (
          <section key={cat.id} id={cat.id} className="scroll-mt-32" aria-labelledby={`${cat.id}-heading`}>
            <h2 id={`${cat.id}-heading`} className="text-xl font-bold tracking-tight text-foreground mb-4">
              {cat.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {items.map((g) => (
                <Link
                  key={g.slug}
                  href={`/guides/${g.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 transition-all duration-200 hover:border-primary/50 hover:shadow-sm"
                >
                  <div>
                    <h3 className="font-semibold text-foreground leading-snug group-hover:text-primary transition-colors">
                      {g.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{g.description}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      {g.readingMinutes} min read
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-primary">
                      Read <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Container>
  );
}
