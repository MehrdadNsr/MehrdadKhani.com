import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";


export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: DATA.name,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  openGraph: {
    title: `${DATA.name}`,
    description: DATA.description,
    url: DATA.url,
    siteName: `${DATA.name}`,
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: `${DATA.name}`,
    card: "summary_large_image",
  },
  verification: {
    google: "",
    yandex: "",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased relative",
          GeistSans.variable,
          GeistMono.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="light">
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
