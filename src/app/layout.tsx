import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { Suspense } from "react";
import "./globals.css";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { ChromeGate } from "@/components/layout/ChromeGate";
import { InvestorNoticesDialog } from "@/components/layout/InvestorNotices";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Preloader } from "@/components/motion/Preloader";
import { Cursor } from "@/components/motion/Cursor";
import { SITE_URL, jsonLdScript, organizationJsonLd } from "@/lib/seo";
import { announcements } from "@/lib/investor";

/** EnableStack accessibility widget (github.com/EnableUser-Suryanshu/enablestack-widget). Pin a release tag, never @main. */
const ENABLESTACK_SRC = "https://cdn.jsdelivr.net/gh/EnableUser-Suryanshu/enablestack-widget@v2.3.1/enablestack-widget.js";
const ENABLESTACK_CONFIG = {
  colors: { primary: "#1b78b3" }, // FE blue
  widgetPosition: { side: "right" },
  icon: "default",
};

// Fonts are self-hosted from npm (@fontsource), so builds never depend on fetching Google Fonts.
const poppins = localFont({
  src: [
    { path: "../../node_modules/@fontsource/poppins/files/poppins-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "../../node_modules/@fontsource/poppins/files/poppins-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../node_modules/@fontsource/poppins/files/poppins-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../../node_modules/@fontsource/poppins/files/poppins-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../../node_modules/@fontsource/poppins/files/poppins-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
});
const ibmPlexMono = localFont({
  src: [
    { path: "../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "FE Securities | Financial Market Specialists since 1995",
    template: "%s | FE Securities",
  },
  description:
    "FE Securities Pvt. Ltd., New Delhi: SEBI registered stock broker (NSE and BSE), CDSL depository participant and portfolio manager, established in 1995. Equities, F&O, IPOs, Sovereign Gold Bonds and PMS.",
  keywords: [
    "FE Securities",
    "stock broker New Delhi",
    "NSE BSE member",
    "CDSL depository participant",
    "portfolio management services",
    "IPO application",
    "Sovereign Gold Bonds",
    "demat account",
  ],
  applicationName: "FE Securities",
  authors: [{ name: "FE Securities Pvt. Ltd." }],
  openGraph: { type: "website", locale: "en_IN", siteName: "FE Securities", url: "/" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  formatDetection: { telephone: true, email: true, address: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${poppins.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Flag JS availability before paint so reveal animations never hide content for no-JS users */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(d){d.classList.add('js');try{if(sessionStorage.getItem('fe-bar-closed'))d.classList.add('bar-closed');if(sessionStorage.getItem('fe-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('no-intro')}catch(e){d.classList.add('no-intro')}})(document.documentElement)",
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(organizationJsonLd)} />
        {/* The widget reads this config when it loads, so it is set first, in <head>. */}
        <script dangerouslySetInnerHTML={{ __html: `window.ENABLESTACK_CONFIG=${JSON.stringify(ENABLESTACK_CONFIG)};` }} />
      </head>
      <body className="min-h-dvh overflow-x-clip">
        {/* The site chrome is left out on /studio, the admin panel (see ChromeGate). */}
        <Suspense fallback={null}>
          <ChromeGate>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-ink focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
            >
              Skip to main content
            </a>
            <Preloader />
            <SmoothScroll />
            <AnnouncementBar messages={announcements} />
            <Navbar />
          </ChromeGate>
        </Suspense>
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Suspense fallback={null}>
          <ChromeGate>
            <Footer />
            <InvestorNoticesDialog />
            <Cursor />
            <Script id="enablestack-widget" src={ENABLESTACK_SRC} strategy="afterInteractive" />
          </ChromeGate>
        </Suspense>
      </body>
    </html>
  );
}
