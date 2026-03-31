import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Github, Twitter, Linkedin } from "lucide-react";

export const Footer = () => (
  <footer className="bg-[#050505] border-t border-[#1a1a1a] pt-20 pb-10">
    <div className="container mx-auto px-4 max-w-7xl">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mb-16">
        <div className="col-span-2 lg:col-span-2">
          <Link href="/" className="inline-block mb-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#ccff00] flex items-center justify-center font-bold text-black font-heading text-xl">
                S
              </div>
              <span className="font-heading font-bold text-xl text-white tracking-tight">
                Scale with Alap
              </span>
            </div>
          </Link>
          <p className="text-zinc-400 text-sm leading-relaxed mb-6 max-w-sm">
            We are a technical agency building production-grade AI systems,
            automated workflows, and high-performance infrastructure for
            companies that value ROI over slide decks.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="https://twitter.com/alapp"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[#111] border border-[#222] flex items-center justify-center text-zinc-400 hover:text-[#ccff00] hover:border-[#ccff00]/50 transition-colors"
            >
              <Twitter className="w-4 h-4" />
            </Link>
            <Link
              href="https://linkedin.com/in/alapp"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[#111] border border-[#222] flex items-center justify-center text-zinc-400 hover:text-[#ccff00] hover:border-[#ccff00]/50 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </Link>
            <Link
              href="https://github.com/alapp"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[#111] border border-[#222] flex items-center justify-center text-zinc-400 hover:text-[#ccff00] hover:border-[#ccff00]/50 transition-colors"
            >
              <Github className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div>
          <h4 className="text-white font-heading font-bold mb-6 tracking-wide text-sm uppercase">
            Services
          </h4>
          <ul className="space-y-4">
            <li>
              <Link
                href="#services"
                className="text-zinc-400 hover:text-[#ccff00] text-sm transition-colors"
              >
                AI Support Agents
              </Link>
            </li>
            <li>
              <Link
                href="#services"
                className="text-zinc-400 hover:text-[#ccff00] text-sm transition-colors"
              >
                AI Receptionists
              </Link>
            </li>
            <li>
              <Link
                href="#services"
                className="text-zinc-400 hover:text-[#ccff00] text-sm transition-colors"
              >
                Outbound SDR Systems
              </Link>
            </li>
            <li>
              <Link
                href="#services"
                className="text-zinc-400 hover:text-[#ccff00] text-sm transition-colors"
              >
                Workflow Automation
              </Link>
            </li>
            <li>
              <Link
                href="#services"
                className="text-zinc-400 hover:text-[#ccff00] text-sm transition-colors"
              >
                Full-Stack Web Dev
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-heading font-bold mb-6 tracking-wide text-sm uppercase">
            Company
          </h4>
          <ul className="space-y-4">
            <li>
              <Link
                href="#about"
                className="text-zinc-400 hover:text-[#ccff00] text-sm transition-colors"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="#proof"
                className="text-zinc-400 hover:text-[#ccff00] text-sm transition-colors"
              >
                Client Results
              </Link>
            </li>
            <li>
              <Link
                href="https://vibe44.com"
                className="text-zinc-400 hover:text-[#ccff00] text-sm transition-colors flex items-center gap-2"
              >
                Vibe44{" "}
                <Badge className="bg-[#ccff00]/10 text-[#ccff00] hover:bg-[#ccff00]/20 text-[10px] px-1.5 py-0">
                  SaaS
                </Badge>
              </Link>
            </li>
            <li>
              <Link
                href="#contact"
                className="text-zinc-400 hover:text-[#ccff00] text-sm transition-colors"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-heading font-bold mb-6 tracking-wide text-sm uppercase">
            Legal
          </h4>
          <ul className="space-y-4">
            <li>
              <Link
                href="#"
                className="text-zinc-400 hover:text-[#ccff00] text-sm transition-colors"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-zinc-400 hover:text-[#ccff00] text-sm transition-colors"
              >
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#1a1a1a] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-zinc-500 text-sm">
          © {new Date().getFullYear()} Scale with Alap. All rights reserved.
        </p>
        <div className="flex items-center gap-2 text-sm text-zinc-500">
          Operated by{" "}
          <span className="text-zinc-300 font-medium whitespace-nowrap">
            Alap
          </span>
        </div>
      </div>
    </div>
  </footer>
);
