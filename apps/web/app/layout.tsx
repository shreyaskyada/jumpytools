import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/layout/Header";
import Subheader from "@/components/layout/Subheader";
import Footer from "@/components/layout/Footer";
import CookieConsent from "@/components/layout/CookieConsent";
import { SITE_URL } from "@/config/site";
import "./globals.css";

const GOOGLE_TAG_ID = "GTM-M49W8HWJ";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Jumpytools - Free Online Developer and Content Tools",
    template: "%s",
  },
  description: "Free online developer, text, image, and calculator tools that run entirely in your browser. Format JSON, decode JWTs, compress images, and more — no sign-up, no uploads.",
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Jumpytools",
    title: "Jumpytools - Free Online Developer and Content Tools",
    description: "Free online developer, text, image, and calculator tools that run entirely in your browser. Format JSON, decode JWTs, compress images, and more — no sign-up, no uploads.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jumpytools - Free Online Developer and Content Tools",
    description: "Free online developer, text, image, and calculator tools that run entirely in your browser. Format JSON, decode JWTs, compress images, and more — no sign-up, no uploads.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://analytics.ahrefs.com" />
        <Script
          src={`https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-tag" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        <Script
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="TIOVxT3z+aML5HFd7XJTdg"
          strategy="lazyOnload"
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1375243567926496"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <Subheader />
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer />
          <CookieConsent />
        </ThemeProvider>
      </body>
    </html>
  );
}

