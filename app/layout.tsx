import type { Metadata } from "next";
import { Instrument_Serif, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import ScrollToTop from "../components/shared/scroll-to-top";
import SmoothScroll from "../components/shared/smooth-scroll";
import CookieBanner from "../components/shared/cookie-banner";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
  preload: true,
});

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-bricolage-grotesque",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title:
    "Zero Headache - The fully-managed AI front desk that responds to every lead for local service businesses.",
  description:
    "Zero Headache answers, qualifies, and books every lead across 10 channels, 24/7, and syncs each booking to your CRM.",
  metadataBase: new URL("https://zeroheadache.co"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Zero Headache - The fully-managed AI front desk that responds to every lead for local service businesses.",
    description:
      "Zero Headache answers every lead across 10 channels, 24/7, and books the appointment straight into your calendar & CRM.",
    url: "https://zeroheadache.co",
    siteName: "Zero Headache",
    images: [
      {
        url: "/opengraph.webp",
        width: 1200,
        height: 630,
        alt: "Zero Headache - The fully-managed AI front desk that responds to every lead for local service businesses.",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Zero Headache - The fully-managed AI front desk that responds to every lead for local service businesses.",
    description:
      "Zero Headache answers every lead across 10 channels, 24/7, and books the appointment straight into your calendar & CRM.",
    images: ["/opengraph.webp"],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://zeroheadache.co/",
      name: "Zero Headache",
      url: "https://zeroheadache.co",
      logo: "https://zeroheadache.co/logo.webp",
      description:
        "The fully-managed AI front desk that responds to every lead for local service businesses, qualifies each one, and books the appointment into your calendar & CRM. 24/7 across 10 channels.",
      founder: {
        "@type": "Person",
        name: "Alap Putatunda",
        url: "https://www.linkedin.com/in/scalewithalap",
      },
      contactPoint: {
        "@type": "ContactPoint",
        email: "alap@zeroheadache.co",
        contactType: "sales",
        availableLanguage: ["English"],
      },
      sameAs: [
        "https://x.com/zeroheadacheAI",
        "https://www.linkedin.com/company/zeroheadahceai",
        "https://www.instagram.com/zeroheadacheai/",
        "https://www.facebook.com/zeroheadacheAI/",
        "https://www.threads.com/@zeroheadacheai",
      ],
      areaServed: ["US", "CA", "GB", "FR", "DE", "NL", "AT", "BE", "IE", "AU"],
    },
    {
      "@type": "WebSite",
      "@id": "https://zeroheadache.co/",
      url: "https://zeroheadache.co",
      name: "Zero Headache",
      publisher: { "@id": "https://zeroheadache.co/" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${instrumentSerif.variable} ${bricolageGrotesque.variable} h-full antialiased sleek-scrollbar`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body
        className="min-h-full flex flex-col font-sans text-main relative overflow-x-hidden select-none sleek-scrollbar"
        suppressHydrationWarning
      >
        <SmoothScroll>
          <Header />
          {children}
          <Footer />
          <ScrollToTop />
          <CookieBanner />
        </SmoothScroll>
      </body>
    </html>
  );
}
