import React from "react";
import LegalNavigation from "./legal-navigation";
import TestimonialsSection from "@/components/testimonials";

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex-1 flex flex-col w-full relative pt-9 md:pt-28 bg-bg">
      <div className="mx-auto max-w-7xl w-full relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start bg-bg pb-12 md:pb-22">
        <LegalNavigation />

        {/* POLICY CONTENT CONTAINER */}
        <article className="md:col-span-8 bg-surface border border-border p-6 md:p-8 rounded-3xl shadow-xs min-h-[600px] text-left">
          {children}
        </article>
      </div>

      {/* ─── Testimonials Section ─── */}
      <TestimonialsSection className="bg-surface" />
    </main>
  );
}
