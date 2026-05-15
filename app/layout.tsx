import type { Metadata } from "next";
import { DM_Sans, Host_Grotesk } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";
import { Maintenance } from "@/components/marketing/maintenance";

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
  const isMaintenanceMode = process.env.MAINTENANCE_MODE === "true";

  return (
    <html
      lang="en"
      className={cn(hostGrotesk.variable, "font-sans", dmSans.variable)}
    >
      <body
        className="font-sans antialiased selection:bg-primary selection:text-[color:var(--primary-foreground)]"
        suppressHydrationWarning
      >
        {isMaintenanceMode ? (
          <Maintenance />
        ) : (
          <div className="site-shell text-foreground">
          <a
            href="#main-content"
            className="fixed left-4 top-4 z-[100] -translate-y-16 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-[color:var(--primary-foreground)] transition-transform duration-[var(--motion-duration-fast)] ease-[var(--motion-ease-out)] focus:translate-y-0"
          >
            Skip to content
          </a>
          <SiteHeader />
          <div id="main-content" className="relative z-0">
            {children}
          </div>
          <SiteFooter />
        </div>
        )}
      </body>
    </html>
  );
}
