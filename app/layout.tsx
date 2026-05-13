import type { Metadata } from "next";
import { DM_Sans, Host_Grotesk } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });

const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "Scale with Alap | Premium AI Implementation Systems",
  description:
    "Fixed-scope, API-native AI systems for revenue capture, support automation, operations, outbound, and retention.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cn(hostGrotesk.variable, "font-sans", dmSans.variable)}
    >
      <body className="font-sans antialiased" suppressHydrationWarning>
        <div className="min-h-screen bg-[color:var(--background)] text-[color:var(--foreground)]">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
