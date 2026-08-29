"use client";

import { useState } from "react";
import { Copy, Check, FileText } from "lucide-react";

export default function CopyRawButton({ rawText }: { rawText: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rawText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback if clipboard API is unavailable
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href="/llms.txt"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs md:text-sm font-semibold rounded-xl bg-surface border border-border text-main hover:text-brand hover:border-brand/30 transition-all duration-200 shadow-xs"
      >
        <FileText className="w-4 h-4 text-brand" />
        View Raw llms.txt
      </a>
      <button
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs md:text-sm font-semibold rounded-xl bg-brand text-white hover:bg-brand-dark transition-all duration-200 shadow-xs cursor-pointer"
        aria-label="Copy raw markdown text"
      >
        {copied ? (
          <>
            <Check className="w-4 h-4 text-white" />
            <span>Copied!</span>
          </>
        ) : (
          <>
            <Copy className="w-4 h-4" />
            <span>Copy Raw Markdown</span>
          </>
        )}
      </button>
    </div>
  );
}
