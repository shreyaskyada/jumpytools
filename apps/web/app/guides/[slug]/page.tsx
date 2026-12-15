import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CalendarDays, Clock, ListTree } from 'lucide-react';
import Container from '@/components/layout/Container';
import { guides } from '@/config/guides';
import { tools } from '@/config/tools';
import { categories } from '@/config/categories';
import { SITE_URL, SITE_NAME } from '@/config/site';
import { formatGuideDate, getGuide } from '@/lib/guides';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  const url = `${SITE_URL}/guides/${guide.slug}`;
  return {
    title: `${guide.title} | Jumpytools`,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: {
      title: guide.title,
      description: guide.description,
      url,
      type: 'article',
      siteName: SITE_NAME,
      publishedTime: guide.published,
      modifiedTime: guide.updated,
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.title,
      description: guide.description,
    },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const url = `${SITE_URL}/guides/${guide.slug}`;
  const category = categories.find((c) => c.id === guide.category);
  const guideTools = guide.tools
    .map((s) => tools.find((t) => t.slug === s))
    .filter((t): t is (typeof tools)[number] => Boolean(t));
  const relatedGuides = guides
    .filter((g) => g.slug !== guide.slug)
    .map((g) => ({
      g,
      score:
        (g.category === guide.category ? 1 : 0) +
        g.tools.filter((t) => guide.tools.includes(t)).length * 2,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.g);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: guide.title,
    description: guide.description,
    url,
    mainEntityOfPage: url,
    datePublished: guide.published,
    dateModified: guide.updated,
    wordCount: guide.wordCount,
    inLanguage: 'en',
    author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
  };
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides` },
      { '@type': 'ListItem', position: 3, name: guide.title, item: url },
    ],
  };

  const toolCards = guideTools.length > 0 && (
    <div className="flex flex-col gap-3">
      {guideTools.map((tool) => (
        <Link
          key={tool.slug}
          href={`/tools/${tool.slug}`}
          className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 transition-colors hover:border-primary/50"
        >
          <span className="min-w-0">
            <span className="block font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
              {tool.title}
            </span>
            <span className="block text-xs text-muted-foreground line-clamp-2">{tool.description}</span>
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
        </Link>
      ))}
    </div>
  );

  return (
    <Container className="py-10 flex-grow">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <nav className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground/80 mb-6 font-medium" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
        <span className="text-muted-foreground/45">/</span>
        <Link href="/guides" className="hover:text-foreground transition-colors">Guides</Link>
        <span className="text-muted-foreground/45">/</span>
        <span className="text-foreground font-semibold line-clamp-1" aria-current="page">{guide.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px] gap-10 xl:gap-14">
        <article className="min-w-0 max-w-3xl">
          <header className="mb-8">
            {category && (
              <Link
                href={`/category/${category.id}`}
                className="inline-flex items-center rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary mb-4 hover:bg-primary/15 transition-colors"
              >
                {category.name}
              </Link>
            )}
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground leading-tight">
              {guide.title}
            </h1>
            <p className="mt-3 text-base md:text-lg text-muted-foreground leading-relaxed">{guide.description}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5" />
                Updated <time dateTime={guide.updated}>{formatGuideDate(guide.updated)}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {guide.readingMinutes} min read
              </span>
              <span>By the {SITE_NAME} team</span>
            </div>
          </header>

          {/* Mobile table of contents */}
          {guide.toc.length > 0 && (
            <details className="lg:hidden mb-8 rounded-xl border border-border bg-muted/30 px-4 py-3 group">
              <summary className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-foreground list-none [&::-webkit-details-marker]:hidden">
                <ListTree className="h-4 w-4 text-primary" />
                On this page
                <span className="ml-auto text-xs font-normal text-muted-foreground group-open:hidden">Show</span>
                <span className="ml-auto text-xs font-normal text-muted-foreground hidden group-open:inline">Hide</span>
              </summary>
              <ol className="mt-3 flex flex-col gap-2 border-t border-border/60 pt-3 text-sm">
                {guide.toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="text-muted-foreground hover:text-foreground transition-colors">{t.text}</a>
                  </li>
                ))}
              </ol>
            </details>
          )}

          <div className="guide-content" dangerouslySetInnerHTML={{ __html: guide.html }} />

          {guideTools.length > 0 && (
            <section className="mt-12 rounded-2xl border border-primary/20 bg-primary/5 p-5 md:p-6" aria-labelledby="try-tools">
              <h2 id="try-tools" className="text-lg font-bold text-foreground mb-1">Try it yourself</h2>
              <p className="text-sm text-muted-foreground mb-4">
                These free tools run entirely in your browser — nothing you paste is uploaded.
              </p>
              {toolCards}
            </section>
          )}

          {relatedGuides.length > 0 && (
            <section className="mt-12" aria-labelledby="related-guides">
              <h2 id="related-guides" className="text-xl font-bold tracking-tight text-foreground mb-4">Related guides</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedGuides.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guides/${g.slug}`}
                    className="group flex flex-col rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/50"
                  >
                    <span className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">{g.title}</span>
                    <span className="mt-1 text-xs text-muted-foreground line-clamp-3">{g.description}</span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>

        {/* Desktop sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-32 flex flex-col gap-8 max-h-[calc(100vh-9rem)] overflow-y-auto pb-4">
            {guide.toc.length > 0 && (
              <nav aria-label="Table of contents">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">On this page</p>
                <ol className="flex flex-col gap-2 border-l border-border text-sm">
                  {guide.toc.map((t) => (
                    <li key={t.id}>
                      <a
                        href={`#${t.id}`}
                        className="-ml-px block border-l border-transparent pl-3 text-muted-foreground hover:border-primary hover:text-foreground transition-colors"
                      >
                        {t.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            {guideTools.length > 0 && (
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Tools in this guide</p>
                {toolCards}
              </div>
            )}
          </div>
        </aside>
      </div>
    </Container>
  );
}
