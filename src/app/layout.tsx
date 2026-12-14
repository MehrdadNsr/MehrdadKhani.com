import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";


const TITLE = "Mer Khani | Architect of the Agentic World";
const DESC =
  "Architect of the Agentic World. I build where humans and AI agents live together: TRAP, a next-generation internet (patents pending), Vazne (live on the App Store), CelTip, multi-agent tooling and research on agent language. Toronto.";
const GA_ID = "G-E50PFBPNTZ";

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: { default: TITLE, template: `%s | ${DATA.name}` },
  description: DESC,
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: DATA.url,
    siteName: DATA.name,
    locale: "en_CA",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Mer Khani: Architect of the Agentic World" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/og.png"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mer Khani",
  alternateName: ["Mehrdad Khani", "Mehrdad Nasrollahkhani", "Mehrdad Nasrollah Khani"],
  url: "https://mehrdadkhani.com/",
  image: "https://mehrdadkhani.com/me.webp",
  jobTitle: "Architect of the Agentic World",
  worksFor: { "@type": "Organization", name: "Trafactor", url: "https://trafactor.com/" },
  address: { "@type": "PostalAddress", addressLocality: "Toronto", addressRegion: "ON", addressCountry: "CA" },
  description: DESC,
  sameAs: ["https://orcid.org/0000-0002-7286-7389", "https://www.linkedin.com/in/Mehrdad-Khani", "https://github.com/MehrdadNsr", "https://trafactor.com/"],
  knowsAbout: ["AI agents", "LLM applications", "RAG", "Workflow automation", "n8n", "Mobile apps"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </head>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased relative",
          GeistSans.variable,
          GeistMono.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <TooltipProvider delayDuration={0}>
            <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
              <div className="glow absolute -left-40 -top-40 size-[520px] rounded-full bg-indigo-400/20 blur-3xl dark:bg-indigo-500/15" />
              <div className="glow absolute -right-40 top-1/3 size-[460px] rounded-full bg-rose-400/15 blur-3xl [animation-delay:-6s] dark:bg-rose-500/10" />
              <div className="glow absolute bottom-[-200px] left-1/4 size-[520px] rounded-full bg-sky-400/15 blur-3xl [animation-delay:-12s] dark:bg-sky-500/10" />
              <div className="absolute inset-0 [background-image:radial-gradient(color-mix(in_oklab,currentColor_14%,transparent)_1px,transparent_1px)] [background-size:22px_22px] text-foreground [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />
            </div>
            <div className="absolute inset-0 top-0 left-0 right-0 h-[380px] overflow-hidden z-0">
              <FlickeringGrid
                className="h-full w-full"
                squareSize={3}
                gridGap={4}
                color="rgb(99, 102, 241)"
                maxOpacity={0.35}
                style={{
                  maskImage: "linear-gradient(to bottom, black, transparent)",
                  WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
                }}
              />
            </div>
            <div className="relative z-10 max-w-2xl mx-auto py-12 pb-24 sm:py-24 px-6">
              {children}
            </div>
            <Navbar />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
