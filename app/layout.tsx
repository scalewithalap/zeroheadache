import type {Metadata} from 'next';
import { DM_Sans, Host_Grotesk } from 'next/font/google';
import './globals.css'; // Global styles

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
});

const hostGrotesk = Host_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
});

export const metadata: Metadata = {
  title: 'Scale with Alap',
  description: 'A stunning, modern, and high-converting landing page for an AI automation agency.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${hostGrotesk.variable}`}>
      <body className="font-sans antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}
