import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";
import ClientHome from "./client-home";
import Container from "@/components/layout/Container";
import { tools } from "@/config/tools";
import { categories } from "@/config/categories";
import { SITE_URL } from "@/config/site";
import { guides } from "@/config/guides";

export const metadata: Metadata = {
  title: "Jumpytools - Free Online Developer and Content Tools",
  description: "Free online developer, text, image, and calculator tools that run entirely in your browser. Format JSON, decode JWTs, compress images, and more — no sign-up, no uploads.",
  alternates: {
    canonical: SITE_URL,
  },
  keywords: [
    'online developer tools',
    'free developer tools',
    'web developer utilities',
    'online tools',
    'developer utilities',
    'free online tools',
    'text tools',
    'content tools',
    'developer tools online',
    'web tools',
    'code tools',
    'formatting tools',
    'converter tools',
    'calculator tools',
    'security tools',
    'json formatter',
    'uuid generator',
    'base64 converter',
    'password generator',
    'qr code generator',
    'text diff',
    'word counter',
    'timestamp converter',
    'color converter',
    'image compressor',
    'jumpytools',
    'jumpy tools',
  ],
};

function ClientHomeSkeleton() {
  return (
    <div className="flex flex-col gap-14 pb-10 animate-pulse">
      {/* Hero Search Section */}
      <div className="flex flex-col items-center text-center gap-6 max-w-4xl mx-auto px-4 w-full relative">
        <div className="w-full max-w-2xl h-16 bg-muted rounded-2xl" />
        
        {/* Suggestion Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-2 max-w-2xl">
          <div className="h-4 w-12 bg-muted rounded mr-2" />
          <div className="h-8 w-32 bg-muted rounded-lg" />
          <div className="h-8 w-32 bg-muted rounded-lg" />
          <div className="h-8 w-32 bg-muted rounded-lg" />
        </div>
      </div>

      {/* Interactive Category Tabs Filter */}
      <div className="w-full border-y border-border/40 py-5 bg-muted/5 flex items-center justify-center">
        <div className="flex flex-wrap items-center justify-center gap-2 px-4 max-w-7xl w-full">
          <div className="h-10 w-28 bg-muted rounded-xl" />
          <div className="h-10 w-28 bg-muted rounded-xl" />
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-10 w-28 bg-muted rounded-xl hidden sm:block" />
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex flex-col gap-6 w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/30">
          <div className="h-8 w-32 bg-muted rounded" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="h-40 bg-muted/50 border border-border/50 rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const webSiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Jumpytools",
    url: SITE_URL,
    description: "Free online developer, text, image, and calculator tools that run entirely in your browser. Format JSON, decode JWTs, compress images, and more — no sign-up, no uploads.",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };

  // ItemList tells Google "this page is a directory — each tool lives at its own URL"
  // This prevents the homepage from cannibalizing individual tool pages in search results
  const indexedTools = tools.filter((tool) => !tool.noindex);
  const toolsItemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Free Online Developer and Content Tools",
    description: "A collection of free, browser-based developer utilities, text tools, image tools, and calculators.",
    numberOfItems: indexedTools.length,
    itemListElement: indexedTools.map((tool, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: tool.title,
      description: tool.description,
      url: `${SITE_URL}/tools/${tool.slug}`,
    })),
  };

  return (
    <Container className="py-10 flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(toolsItemListJsonLd) }}
      />
      {/* Server-rendered hero so the heading is in the initial HTML */}
      <div className="flex flex-col items-center text-center gap-6 max-w-4xl mx-auto pt-6 md:pt-14 pb-8 px-4 w-full">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/50 border border-border/50 text-sm font-medium text-muted-foreground mb-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <span>Your all-in-one workspace</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground bg-clip-text text-transparent bg-gradient-to-br from-foreground to-foreground/70 leading-tight">
          Free Developer & Content Tools,
          <br /> All In One Place.
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
          Format JSON, convert images, generate UUIDs, and more—instantly,
          securely, and completely in your browser.
        </p>
      </div>

      <Suspense fallback={<ClientHomeSkeleton />}>
        <ClientHome tools={tools} categories={categories} />
      </Suspense>

      {/* Server-rendered tool directory — always in the HTML for crawlers */}
      <section className="border-t border-border/60 mt-14 pt-10 pb-6">
        <h2 className="text-2xl font-bold tracking-tight text-foreground mb-2">
          Browse All Free Online Tools
        </h2>
        <p className="text-sm text-muted-foreground mb-8 max-w-2xl">
          {tools.length} free browser-based tools — no sign-up, no data uploaded, everything runs 100% client-side.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-6">
          {categories.map((cat) => {
            const catTools = tools.filter((t) => t.category === cat.id);
            if (catTools.length === 0) return null;
            return (
              <div key={cat.id}>
                <h3 className="font-semibold text-foreground text-sm mb-2">
                  <a href={`/category/${cat.id}`} className="hover:underline">
                    {cat.name}
                  </a>
                </h3>
                <ul className="space-y-1">
                  {catTools.map((tool) => (
                    <li key={tool.slug}>
                      <a
                        href={`/tools/${tool.slug}`}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {tool.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Guides — long-form articles that explain the formats behind the tools */}
      <section className="border-t border-border/60 mt-8 pt-10 pb-6" aria-labelledby="home-guides">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div>
            <h2 id="home-guides" className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-primary" />
              Guides &amp; Tutorials
            </h2>
            <p className="text-sm text-muted-foreground mt-2 max-w-2xl">
              Step-by-step explanations of the formats and formulas behind the tools, with examples you can try yourself.
            </p>
          </div>
          <Link href="/guides" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
            All guides <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {guides.slice(0, 6).map((g) => (
            <Link
              key={g.slug}
              href={`/guides/${g.slug}`}
              className="group flex flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/50"
            >
              <span className="font-semibold text-foreground leading-snug group-hover:text-primary transition-colors">{g.title}</span>
              <span className="mt-2 text-sm text-muted-foreground line-clamp-2">{g.description}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Server-rendered introduction — explains what the site is and how the tools work */}
      <section className="border-t border-border/60 mt-8 pt-10 pb-6 max-w-3xl">
        <h2 className="text-2xl font-bold tracking-tight text-foreground mb-4">
          What Is Jumpytools?
        </h2>
        <div className="flex flex-col gap-4 text-sm md:text-base text-muted-foreground leading-relaxed">
          <p>
            Jumpytools is a collection of small, focused web tools for the jobs that interrupt a normal workday: checking why an API response will not parse, reading the claims inside a JWT, shrinking a screenshot before it goes into a ticket, turning a Unix timestamp from a log line into a real date, or working out what 18% of an invoice is. Each tool does one job and shows you the result immediately, without an account, an upload queue, or a download step.
          </p>
          <p>
            The tools run in your browser. When you paste JSON, text, or a token, or drop in an image, the work is done by JavaScript on your own device rather than on our servers. That matters for the inputs people actually paste into these tools — production API payloads, access tokens, internal documents, and personal photos — which should not be sent to a stranger&apos;s backend just to be reformatted.
          </p>
          <h3 className="text-lg font-semibold text-foreground mt-2">What you will find here</h3>
          <p>
            <strong className="text-foreground">Developer tools</strong> cover formatting and validating JSON, decoding and signing JWTs, generating UUIDs, URL-encoding strings, converting timestamps and time zones, and turning images into Base64 data URIs. <strong className="text-foreground">Text tools</strong> count words and reading time, change letter case, compare two versions of a document line by line, analyse keyword frequency, and edit Markdown with a live preview. <strong className="text-foreground">Image tools</strong> compress and convert JPG, PNG, and WebP files. <strong className="text-foreground">Calculators</strong> handle percentages, exact age, BMI, and unit conversion, and the <strong className="text-foreground">security tools</strong> generate strong passwords and cryptographic hashes. There is also a small set of games — a love calculator, FLAMES, and a &ldquo;delulu meter&rdquo; — which are clearly labelled as entertainment.
          </p>
          <h3 className="text-lg font-semibold text-foreground mt-2">How each tool page is organised</h3>
          <p>
            Every tool page has the tool at the top, followed by an explanation of how it works and the rules behind it — for example, why JSON rejects trailing commas, how BMI categories are defined, or why a JWT signature cannot be checked without the secret — and answers to the questions people most often ask about that task. If a result surprises you, the explanation underneath should tell you why.
          </p>
          <p>
            If a tool gets something wrong or you need one we do not have yet, <a href="/contact" className="text-primary hover:underline">contact us</a> with an example input. You can read more about how the site is built on the <a href="/about" className="text-primary hover:underline">About page</a>.
          </p>
        </div>
      </section>
    </Container>
  );
}
