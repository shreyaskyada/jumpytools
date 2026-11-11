import { Metadata } from "next";
import Container from "@/components/layout/Container";
import { ShieldCheck, Zap, Heart } from "lucide-react";
import { SITE_URL } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us - Jumpytools",
  description: "What Jumpytools is, how its browser-based tools work, what happens to the data you enter, and how the site is funded and maintained.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
};

export default function AboutPage() {
  return (
    <Container className="py-12 max-w-4xl">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground mb-4">
          About Jumpytools
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed mb-8">
          Jumpytools is a free collection of everyday web tools for developers, writers, students, and anyone who needs a quick, reliable answer — formatting JSON, decoding a token, compressing an image, or calculating a percentage — without creating an account or uploading files to a server.
        </p>
      </div>

      <hr className="border-border mb-10" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="flex flex-col gap-3 p-5 border border-border/80 bg-card rounded-2xl">
          <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h3 className="font-bold text-foreground">Zero-Server Privacy</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Every tool runs completely inside your browser. Your data never leaves your machine, preventing logs or leaks of API keys, config credentials, or personal names.
          </p>
        </div>

        <div className="flex flex-col gap-3 p-5 border border-border/80 bg-card rounded-2xl">
          <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
            <Zap className="h-5 w-5" />
          </div>
          <h3 className="font-bold text-foreground">Blazing Fast</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            No upload queues or server round-trips. Results update as you type because the calculation happens on your own device.
          </p>
        </div>

        <div className="flex flex-col gap-3 p-5 border border-border/80 bg-card rounded-2xl">
          <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
            <Heart className="h-5 w-5" />
          </div>
          <h3 className="font-bold text-foreground">Clean & Simple</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            No sign-up, no fake download buttons, and no redirect chains. Load the page, enter your input, and copy the result.
          </p>
        </div>
      </div>

      <div className="prose prose-sm sm:prose-base dark:prose-invert max-w-none space-y-6 text-muted-foreground leading-relaxed">
        <h2 className="text-2xl font-bold text-foreground mt-8">What Is Jumpytools?</h2>
        <p>
          Jumpytools is a single place for the small utilities people search for many times a week. Instead of opening a different website to format JSON, another to convert a timestamp, and a third to resize an image, you can find them all here with the same layout, the same keyboard-friendly controls, and the same privacy rules.
        </p>
        <p>
          The tools are grouped into categories: developer tools (JSON formatter, JWT decoder and generator, UUID generator, URL encoder, Base64 image converter, timestamp and time zone converters), text tools (word counter, case converter, text diff, word frequency analyzer, Markdown editor, lorem ipsum generator, and list and number randomizers), image tools (compressor and format converter), calculators (percentage, age, BMI, and unit conversion), security tools (password and hash generators), utilities (QR code generator and a name-picker wheel), and a few games made purely for fun.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-8">How the Tools Work</h2>
        <p>
          Each tool is built from a small, self-contained TypeScript engine that does the actual work — parsing, converting, calculating, or encoding — and a user interface on top of it. The engine runs inside your browser tab. When you paste a JWT or drop in a photo:
        </p>
        <ul className="list-disc pl-6 space-y-2 mt-2">
          <li>The input is processed by JavaScript on your device; it is not uploaded to a Jumpytools server.</li>
          <li>We do not store or log the text, files, or values you enter into a tool.</li>
          <li>Image tools use your browser&apos;s built-in Canvas API, so photos are compressed or converted locally.</li>
          <li>Passwords and UUIDs are generated with the browser&apos;s cryptographically secure random-number generator (Web Crypto), not a predictable one.</li>
        </ul>
        <p>
          Every tool page also explains the rules behind the result — the JSON grammar, the structure of a JWT, how BMI categories are defined, how percentage change differs from percentage points — so you can understand and check the output instead of trusting a black box.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-8">How Jumpytools Is Funded</h2>
        <p>
          Jumpytools is free to use. To cover hosting and development, the site shows advertising served by Google AdSense and uses analytics to understand which pages are visited. Those services work at the page level, like on most websites; they do not receive the content you type or upload into a tool. Our <a href="/privacy-policy" className="text-primary hover:underline">Privacy Policy</a> explains this in detail.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-8">Accuracy and Corrections</h2>
        <p>
          The tools follow published standards where they exist — RFC 8259 for JSON, RFC 7519 for JWTs, RFC 4122/9562 for UUIDs, RFC 3986 for URL encoding, and the WHO adult BMI categories. Calculators and converters are for general information; for medical, legal, or financial decisions, confirm important results with a qualified professional.
        </p>
        <p>
          If a result looks wrong, please <a href="/contact" className="text-primary hover:underline">tell us</a> with the exact input you used. Reproducible reports are the fastest way for a bug to get fixed, and suggestions for new tools help decide what gets built next.
        </p>
      </div>
    </Container>
  );
}
