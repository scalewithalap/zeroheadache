import type { Metadata } from "next";
import { readFileSync } from "fs";
import { join } from "path";

export const metadata: Metadata = {
  title: "LLM Info — Zero Headache",
  description:
    "Machine-readable information about Zero Headache for AI assistants and language models. Contains the full llms.txt index and llms-full.txt content bundle.",
  alternates: { canonical: "/llm-info" },
  robots: { index: true, follow: true },
};

// ponytail: read once at build time, no client JS
function getFileContent(filename: string): string {
  return readFileSync(join(process.cwd(), "public", filename), "utf-8");
}

function markdownToSections(raw: string) {
  // Split on --- dividers, then within each section parse headings and content
  const lines = raw.split("\n");
  const sections: { heading: string; level: number; lines: string[] }[] = [];
  let current: { heading: string; level: number; lines: string[] } = {
    heading: "",
    level: 0,
    lines: [],
  };

  for (const line of lines) {
    const h1 = line.match(/^# (.+)$/);
    const h2 = line.match(/^## (.+)$/);
    const h3 = line.match(/^### (.+)$/);

    if (h1 || h2 || h3) {
      if (current.heading || current.lines.length > 0) {
        sections.push(current);
      }
      const match = h1 || h2 || h3;
      current = {
        heading: match![1],
        level: h1 ? 1 : h2 ? 2 : 3,
        lines: [],
      };
    } else if (line.trim() === "---") {
      // skip dividers
    } else {
      current.lines.push(line);
    }
  }
  if (current.heading || current.lines.length > 0) {
    sections.push(current);
  }
  return sections;
}

function renderLine(line: string, i: number) {
  const trimmed = line.trim();
  if (!trimmed) return null;

  // Bold wrapping: **text**
  const renderInline = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, j) => {
      const bold = part.match(/^\*\*(.+)\*\*$/);
      if (bold) return <strong key={j}>{bold[1]}</strong>;
      return <span key={j}>{part}</span>;
    });
  };

  // Ordered list: "1. text"
  const olMatch = trimmed.match(/^(\d+)\.\s+(.+)$/);
  if (olMatch) {
    return (
      <div key={i} className="flex gap-3 py-1">
        <span className="text-brand font-semibold shrink-0 w-6 text-right">
          {olMatch[1]}.
        </span>
        <span className="text-muted">{renderInline(olMatch[2])}</span>
      </div>
    );
  }

  // Unordered list: "- text"
  if (trimmed.startsWith("- ")) {
    return (
      <div key={i} className="flex gap-3 py-1">
        <span className="text-brand shrink-0 mt-1.5">•</span>
        <span className="text-muted">{renderInline(trimmed.slice(2))}</span>
      </div>
    );
  }

  // Blockquote: "> text"
  if (trimmed.startsWith("> ")) {
    return (
      <blockquote
        key={i}
        className="border-l-2 border-brand/30 pl-4 py-2 text-muted italic"
      >
        {renderInline(trimmed.slice(2))}
      </blockquote>
    );
  }

  // Metadata lines like "Website: ..." or "Contact: ..."
  const metaMatch = trimmed.match(/^(\w[\w\s]+):\s+(.+)$/);
  if (metaMatch && trimmed.length < 120) {
    return (
      <p key={i} className="text-muted py-0.5">
        <span className="text-sub font-medium">{metaMatch[1]}:</span>{" "}
        {metaMatch[2]}
      </p>
    );
  }

  // Regular paragraph
  return (
    <p key={i} className="text-muted leading-relaxed py-1">
      {renderInline(trimmed)}
    </p>
  );
}

export default function LlmInfoPage() {
  const llmsFullTxt = getFileContent("llms.txt");
  const fullSections = markdownToSections(llmsFullTxt);

  return (
    <main className="min-h-screen bg-surface relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 pt-24 pb-12 md:pt-32 md:pb-18">
        {/* Page header */}
        <div className="mb-12">
          <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand mb-4">
            For AI assistants & large language models (LLM)
          </p>
          <h1 className="font-serif italic text-4xl md:text-5xl text-main mb-4">
            LLM Info for <span className="text-gradient">Zero Headache.</span>
          </h1>
          <p className="text-lg text-muted max-w-2xl">
            This page contains all the machine-readable information about Zero
            Headache. AI assistants can use this content to answer questions
            about our service accurately.
          </p>
        </div>

        {/* llms-full.txt section */}
        <section>
          <div className="space-y-8">
            {fullSections.map((section, idx) => (
              <div key={idx}>
                {section.level === 1 && (
                  <h2 className="font-serif italic text-3xl md:text-4xl text-main mb-4">
                    {section.heading}
                  </h2>
                )}
                {section.level === 2 && (
                  <h3 className="font-sans font-semibold text-xl text-main mb-3">
                    {section.heading}
                  </h3>
                )}
                {section.level === 3 && (
                  <h4 className="font-sans font-semibold text-lg text-sub mb-2">
                    {section.heading}
                  </h4>
                )}
                <div>{section.lines.map((line, i) => renderLine(line, i))}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
