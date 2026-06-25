import React from "react";
import { AlertCircle, ArrowRight } from "lucide-react";
import Navbar from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "404 Page Not Found — Scale with Alap",
  description: "This page went unanswered. Let's get you back on track.",
};

export default function NotFound() {
  return (
    <>
      <Navbar />

      <main className="flex-1 flex flex-col w-full relative pt-28 items-center justify-center min-h-[60vh]">
        <div className="absolute inset-0 z-0 pointer-events-none bg-grid-pattern opacity-[0.2]" />

        <section className="relative z-10 py-16 px-4 text-center max-w-lg space-y-6">
          <div className="bg-accent/5 p-4 rounded-full w-fit mx-auto border border-accent/10">
            <AlertCircle className="w-12 h-12 text-accent" />
          </div>

          <h1 className="text-4xl md:text-5xl font-serif text-main leading-tight">
            This page went unanswered. <br />
            <span className="italic text-accent font-semibold">
              (Ironic, we know.)
            </span>
          </h1>

          <p className="text-base text-muted max-w-sm mx-auto font-medium">
            The link's broken — but your leads don't have to be. Let's get you
            back on track.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center border border-border bg-surface hover:bg-surface-2 text-main font-semibold px-6 py-3.5 rounded-full transition-all duration-200 cursor-pointer shadow-xs"
            >
              Back to home
            </Link>
            <a
              href="/book-a-call"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold px-6 py-3.5 rounded-full hover:bg-brand/90 transition-all duration-200 cursor-pointer shadow-xs"
            >
              Book a 30-min call
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
