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
  title: "AI Receptionist for Local Services — Hear It Book a Job | Scale with Alap",
  description: "Watch the AI answer, qualify, and book a real job in seconds — then get 25 booked appointments in your first 14 days, guaranteed, or your setup fee back.",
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
        className="bg-[#05031b] font-sans antialiased text-white min-h-screen flex flex-col selection:bg-white/20 selection:text-white"
        suppressHydrationWarning
      >
        {isMaintenanceMode ? (
          <Maintenance />
        ) : (
          <div className="site-shell flex flex-col flex-1">
            <SiteHeader />
            <main id="main-content" className="relative z-0 flex-1 flex flex-col">
              {children}
            </main>
            <SiteFooter />
          </div>
        )}
      </body>
    </html>
  );
}
