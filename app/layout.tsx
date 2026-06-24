import type { Metadata } from "next";
import { Instrument_Serif, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./providers/ThemeProvider";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-bricolage-grotesque",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Scale with Alap | 24/7 AI-Native Lead Capture, Qualify & Book",
  description: "You didn't build your business to babysit a phone. Scale with Alap answers, qualifies, and books every lead across 10 channels — 24/7/365 — and syncs each booking to your CRM.",
  metadataBase: new URL("https://scalewithalap.com"),
  openGraph: {
    title: "Scale with Alap | 24/7 AI-Native Lead Capture, Qualify & Book",
    description: "Stop losing leads to voicemail. Scale with Alap captures, qualifies, and books leads 24/7/365 across 10 channels.",
    url: "https://scalewithalap.com",
    siteName: "Scale with Alap",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Scale with Alap - 24/7 AI-Native Lead Capture & Booking",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Scale with Alap | 24/7 AI-Native Lead Capture, Qualify & Book",
    description: "Stop losing leads to voicemail. Scale with Alap captures, qualifies, and books leads 24/7/365 across 10 channels.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${bricolageGrotesque.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-bg text-text-main relative overflow-x-hidden">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
