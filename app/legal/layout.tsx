import React from "react";
import LegalNavigation from "./legal-navigation";

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex-1 flex flex-col w-full relative pt-28 bg-surface-2/10">
      <div className="mx-auto max-w-7xl px-4 py-12 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <LegalNavigation />

        {/* POLICY CONTENT CONTAINER */}
        <article className="lg:col-span-8 bg-surface border border-border p-8 md:p-12 rounded-3xl shadow-xs min-h-[600px] text-left">
          {children}
        </article>
      </div>
    </main>
  );
}
