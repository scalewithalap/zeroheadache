import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ExternalLink } from "lucide-react";

export const Navbar = () => (
  <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#1a1a1a] bg-[#050505]/80 backdrop-blur-md">
    <div className="container mx-auto px-4 h-16 flex items-center justify-between max-w-7xl">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-[#ccff00] rounded-sm flex items-center justify-center text-black font-bold">
          S
        </div>
        <span className="font-heading font-semibold text-white tracking-tight">
          Scale with Alap
        </span>
      </div>
      <nav className="hidden md:flex items-center gap-6 text-sm font-heading text-zinc-400">
        <Link href="#services" className="hover:text-white transition-colors">
          Services
        </Link>
        <Link href="#proof" className="hover:text-white transition-colors">
          Case Studies
        </Link>
        <Link href="#about" className="hover:text-white transition-colors">
          About
        </Link>
        <Link
          href="https://cal.com/scalewithalap/discovery"
          className="hover:text-white transition-colors"
        >
          Book a Call
        </Link>
        <Link
          href="https://vibe44.com"
          className="hover:text-white transition-colors flex items-center gap-2"
        >
          Vibe44 <ExternalLink className="w-4 h-4" />
        </Link>
      </nav>
      <div className="flex items-center gap-4">
        <Button variant="default" size="sm" asChild>
          <Link href="https://cal.com/scalewithalap/discovery">
            Book Call <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </Button>
      </div>
    </div>
  </header>
);
