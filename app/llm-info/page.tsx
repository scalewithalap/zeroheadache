import type { Metadata } from "next";
import { readFileSync } from "fs";
import { join } from "path";
import Link from "next/link";
import {
  ExternalLink,
  Bot,
  Compass,
  AlertCircle,
  Sparkles,
  Radio,
  Building2,
  CreditCard,
  ShieldCheck,
  Layers,
  Lock,
  Rocket,
  User,
  HelpCircle,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import CopyRawButton from "./copy-button";

export const metadata: Metadata = {
  title: "LLM Info — Zero Headache",
  description:
    "Machine-readable information about Zero Headache for AI assistants and language models. Contains the full llms.txt index and llms-full.txt content bundle.",
  alternates: { canonical: "/llm-info" },
  robots: { index: true, follow: true },
};

function getFileContent(filename: string): string {
  try {
    return readFileSync(join(process.cwd(), "public", filename), "utf-8");
  } catch {
    return "";
  }
}

// Inline formatting: parses **bold** and [link text](url)
function renderFormattedText(text: string) {
  // Regex to split on [link](url) and **bold**
  const regex = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g;
  const parts = text.split(regex);

  return parts.map((part, idx) => {
    if (!part) return null;

    // Link: [Title](url)
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const isInternal =
        linkMatch[2].startsWith("/") ||
        linkMatch[2].includes("zeroheadache.co");
      const cleanHref =
        linkMatch[2].replace(/^https?:\/\/zeroheadache\.co/, "") || "/";

      return isInternal ? (
        <Link
          key={idx}
          href={cleanHref}
          className="inline-flex items-center gap-1 text-brand font-semibold hover:text-brand-dark hover:underline transition-colors"
        >
          {linkMatch[1]}
          <ArrowRight className="w-3.5 h-3.5 inline opacity-70" />
        </Link>
      ) : (
        <a
          key={idx}
          href={linkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-brand font-semibold hover:text-brand-dark hover:underline transition-colors"
        >
          {linkMatch[1]}
          <ExternalLink className="w-3 h-3 inline opacity-70" />
        </a>
      );
    }

    // Bold: **text**
    const boldMatch = part.match(/^\*\*([^*]+)\*\*$/);
    if (boldMatch) {
      return (
        <strong key={idx} className="font-bold text-main">
          {boldMatch[1]}
        </strong>
      );
    }

    return <span key={idx}>{part}</span>;
  });
}

interface ParsedSection {
  title: string;
  level: number;
  rawLines: string[];
}

function parseMarkdownDocument(raw: string) {
  const normalized = raw.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const rawSections = normalized.split(/\n(?=## )/g);

  // First block contains H1 (# Zero Headache) and main blockquote
  const headerBlock = rawSections[0] || "";
  const headerLines = headerBlock
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  let docTitle = "Zero Headache";
  let docLead = "";

  for (const line of headerLines) {
    if (line.startsWith("# ")) {
      docTitle = line.replace(/^#\s+/, "");
    } else if (line.startsWith("> ")) {
      docLead = line.replace(/^>\s+/, "");
    }
  }

  // Parse remaining sections starting with ##
  const sections: ParsedSection[] = [];

  // If first section had a ## heading
  const allSections = rawSections.map((sec) => sec.trim()).filter(Boolean);

  for (const sec of allSections) {
    const lines = sec.split("\n").map((l) => l.trim());
    const firstLine = lines[0] || "";

    if (firstLine.startsWith("## ")) {
      sections.push({
        title: firstLine.replace(/^##\s+/, ""),
        level: 2,
        rawLines: lines.slice(1).filter((l) => l !== "---" && l.length > 0),
      });
    }
  }

  return { docTitle, docLead, sections };
}

function getSectionIcon(title: string) {
  const lower = title.toLowerCase();
  if (lower.includes("site index"))
    return <Compass className="w-5 h-5 text-brand" />;
  if (lower.includes("problem"))
    return <AlertCircle className="w-5 h-5 text-accent" />;
  if (lower.includes("solution"))
    return <Sparkles className="w-5 h-5 text-brand" />;
  if (lower.includes("channel"))
    return <Radio className="w-5 h-5 text-brand" />;
  if (lower.includes("industr"))
    return <Building2 className="w-5 h-5 text-brand" />;
  if (lower.includes("pricing"))
    return <CreditCard className="w-5 h-5 text-brand" />;
  if (lower.includes("guarantee"))
    return <ShieldCheck className="w-5 h-5 text-success" />;
  if (lower.includes("crm") || lower.includes("integration"))
    return <Layers className="w-5 h-5 text-brand" />;
  if (lower.includes("compliance") || lower.includes("security"))
    return <Lock className="w-5 h-5 text-brand" />;
  if (lower.includes("getting started"))
    return <Rocket className="w-5 h-5 text-brand" />;
  if (lower.includes("founder")) return <User className="w-5 h-5 text-brand" />;
  if (lower.includes("faq"))
    return <HelpCircle className="w-5 h-5 text-brand" />;
  return <Bot className="w-5 h-5 text-brand" />;
}

export default function LlmInfoPage() {
  const rawContent = getFileContent("llms.txt");
  const { docLead, sections } = parseMarkdownDocument(rawContent);

  return (
    <main className="min-h-screen bg-bg text-main relative overflow-hidden">
      {/* Background ambient accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl pt-24 pb-16 md:pt-32 md:pb-24 relative z-10">
        {/* Top Header Card */}
        <div className="bg-surface border border-border rounded-3xl p-6 md:p-10 shadow-lg mb-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-border">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 border border-brand/20 text-brand text-xs font-semibold uppercase tracking-wider mb-3">
                <Bot className="w-3.5 h-3.5" />
                AI Front Desk & LLM Knowledge Base
              </div>
              <h1 className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-main font-medium">
                LLM Info for{" "}
                <span className="text-gradient">Zero Headache.</span>
              </h1>
            </div>

            <CopyRawButton rawText={rawContent} />
          </div>

          {/* Lead Summary Callout */}
          {docLead && (
            <div className="mt-6 p-5 md:p-6 rounded-2xl bg-brand/5 border border-brand/15 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-brand" />
              <p className="text-base md:text-lg text-main font-medium leading-relaxed italic">
                "{docLead}"
              </p>
            </div>
          )}
        </div>

        {/* Structured Markdown Sections */}
        <div className="space-y-8">
          {sections.map((section, sIdx) => {
            const icon = getSectionIcon(section.title);

            // Group lines into sub-blocks (H3 headers vs paragraphs vs list items)
            const blocks: {
              type: "h3" | "list" | "paragraph" | "ordered" | "faq";
              heading?: string;
              question?: string;
              answer?: string;
              items?: string[];
              content?: string;
            }[] = [];

            let currentList: string[] = [];
            let currentOrdered: string[] = [];

            const flushLists = () => {
              if (currentList.length > 0) {
                blocks.push({ type: "list", items: [...currentList] });
                currentList = [];
              }
              if (currentOrdered.length > 0) {
                blocks.push({ type: "ordered", items: [...currentOrdered] });
                currentOrdered = [];
              }
            };

            for (let i = 0; i < section.rawLines.length; i++) {
              const line = section.rawLines[i];

              // H3 Heading
              if (line.startsWith("### ")) {
                flushLists();
                blocks.push({
                  type: "h3",
                  heading: line.replace(/^###\s+/, ""),
                });
                continue;
              }

              // FAQ item: **Question?**
              const faqMatch = line.match(/^\*\*([^*]+\?)\*\*\s*(.*)$/);
              if (faqMatch) {
                flushLists();
                const question = faqMatch[1];
                let answer = faqMatch[2] || "";

                // If answer is on subsequent line(s)
                if (
                  !answer &&
                  i + 1 < section.rawLines.length &&
                  !section.rawLines[i + 1].startsWith("**") &&
                  !section.rawLines[i + 1].startsWith("###")
                ) {
                  answer = section.rawLines[i + 1];
                  i++;
                }

                blocks.push({
                  type: "faq",
                  question,
                  answer,
                });
                continue;
              }

              // Ordered List: 1. Item
              const olMatch = line.match(/^\d+\.\s+(.+)$/);
              if (olMatch) {
                if (currentList.length > 0) flushLists();
                currentOrdered.push(olMatch[1]);
                continue;
              }

              // Bullet List: - Item
              if (line.startsWith("- ")) {
                if (currentOrdered.length > 0) flushLists();
                currentList.push(line.replace(/^- \s*/, ""));
                continue;
              }

              // Regular paragraph
              flushLists();
              blocks.push({
                type: "paragraph",
                content: line,
              });
            }

            flushLists();

            const isSiteIndex = section.title
              .toLowerCase()
              .includes("site index");

            return (
              <section
                key={sIdx}
                id={section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                className="bg-surface border border-border rounded-3xl p-6 md:p-8 shadow-sm transition-all duration-200 hover:shadow-md"
              >
                {/* Section Header */}
                <div className="flex items-center gap-3.5 pb-4 mb-6 border-b border-border/80">
                  <div className="p-2.5 rounded-xl bg-brand/10 border border-brand/15 text-brand shrink-0">
                    {icon}
                  </div>
                  <h2 className="font-serif italic text-2xl md:text-3xl text-main font-semibold">
                    {section.title}
                  </h2>
                </div>

                {/* Section Content */}
                <div className="space-y-6">
                  {blocks.map((block, bIdx) => {
                    if (block.type === "h3") {
                      return (
                        <div key={bIdx} className="pt-4 first:pt-0 pb-1">
                          <h3 className="font-sans font-bold text-lg md:text-xl text-main flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-brand shrink-0" />
                            {block.heading}
                          </h3>
                        </div>
                      );
                    }

                    if (block.type === "paragraph" && block.content) {
                      return (
                        <p
                          key={bIdx}
                          className="text-base text-muted font-normal leading-relaxed"
                        >
                          {renderFormattedText(block.content)}
                        </p>
                      );
                    }

                    if (block.type === "faq") {
                      return (
                        <div
                          key={bIdx}
                          className="p-4 md:p-5 rounded-2xl bg-bg/70 border border-border flex flex-col gap-2 hover:border-brand/30 transition-colors"
                        >
                          <div className="flex items-start gap-2.5">
                            <HelpCircle className="w-4 h-4 text-brand shrink-0 mt-1" />
                            <h4 className="text-base md:text-lg font-bold text-main">
                              {block.question}
                            </h4>
                          </div>
                          {block.answer && (
                            <p className="text-sm md:text-base text-muted leading-relaxed pl-6.5 font-medium">
                              {renderFormattedText(block.answer)}
                            </p>
                          )}
                        </div>
                      );
                    }

                    if (block.type === "ordered" && block.items) {
                      return (
                        <div
                          key={bIdx}
                          className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-2"
                        >
                          {block.items.map((item, oIdx) => (
                            <div
                              key={oIdx}
                              className="p-4 rounded-2xl bg-bg/80 border border-border flex items-start gap-3.5"
                            >
                              <div className="w-7 h-7 rounded-xl bg-brand text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                                {oIdx + 1}
                              </div>
                              <div className="text-sm md:text-base text-main font-medium leading-snug">
                                {renderFormattedText(item)}
                              </div>
                            </div>
                          ))}
                        </div>
                      );
                    }

                    if (block.type === "list" && block.items) {
                      // If this is within site index or has links, format as clean responsive cards
                      const hasLinks = block.items.some((it) =>
                        it.includes("]("),
                      );

                      if (isSiteIndex || hasLinks) {
                        return (
                          <div
                            key={bIdx}
                            className="grid grid-cols-1 md:grid-cols-2 gap-3 my-2"
                          >
                            {block.items.map((item, lIdx) => {
                              // Check if line is formatted as `[Title](url): Description` or `[Title](url)`
                              const splitMatch = item.match(
                                /^(\[[^\]]+\]\([^)]+\))(?:\s*[:—\-]\s*(.+))?$/,
                              );

                              if (splitMatch) {
                                const linkRaw = splitMatch[1];
                                const desc = splitMatch[2];

                                return (
                                  <div
                                    key={lIdx}
                                    className="p-3.5 md:p-4 rounded-2xl bg-bg/60 border border-border hover:border-brand/40 hover:bg-bg transition-all duration-200 flex flex-col gap-1 group shadow-2xs"
                                  >
                                    <div className="text-base font-semibold">
                                      {renderFormattedText(linkRaw)}
                                    </div>
                                    {desc && (
                                      <p className="text-xs md:text-sm text-muted leading-relaxed font-normal">
                                        {desc}
                                      </p>
                                    )}
                                  </div>
                                );
                              }

                              return (
                                <div
                                  key={lIdx}
                                  className="p-3.5 rounded-2xl bg-bg/60 border border-border flex items-start gap-3"
                                >
                                  <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.75" />
                                  <div className="text-sm md:text-base text-main font-medium leading-relaxed">
                                    {renderFormattedText(item)}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        );
                      }

                      return (
                        <div key={bIdx} className="space-y-2.5 my-2">
                          {block.items.map((item, lIdx) => (
                            <div
                              key={lIdx}
                              className="flex items-start gap-3 p-3 rounded-xl bg-bg/40 border border-border/60"
                            >
                              <div className="w-1.5 h-1.5 rounded-full bg-brand shrink-0 mt-2" />
                              <div className="text-sm md:text-base text-muted font-medium leading-relaxed">
                                {renderFormattedText(item)}
                              </div>
                            </div>
                          ))}
                        </div>
                      );
                    }

                    return null;
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}
