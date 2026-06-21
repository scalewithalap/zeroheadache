import type {Metadata} from 'next';
import { Bricolage_Grotesque, Instrument_Serif } from 'next/font/google';
import './globals.css';
import { LayoutWrapper } from '@/components/LayoutWrapper';

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-sans',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'Scale with Alap',
  description: 'AI Front Desk for Local Service Businesses',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${bricolageGrotesque.variable} ${instrumentSerif.variable}`}>
       <body className="font-sans antialiased text-[#000000] bg-gradient-to-b from-[#FAFAFA] to-[#F0F4F8] min-h-screen overflow-x-hidden" suppressHydrationWarning>
         <LayoutWrapper>
           {children}
         </LayoutWrapper>
       </body>
    </html>
  );
}
