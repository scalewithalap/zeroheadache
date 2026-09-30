"use client";

import { useEffect } from "react";

interface TallyEmbedProps {
  formId?: string;
  title?: string;
  height?: number;
}

export default function TallyEmbed({
  formId = "Meq9M8",
  title = "Book a Free Audit",
  height,
}: TallyEmbedProps) {
  useEffect(() => {
    const w = "https://tally.so/widgets/embed.js";
    const v = () => {
      const win = window as unknown as { Tally?: { loadEmbeds: () => void } };
      if (typeof win.Tally !== "undefined") {
        win.Tally.loadEmbeds();
      } else {
        document
          .querySelectorAll("iframe[data-tally-src]:not([src])")
          .forEach((e) => {
            const iframe = e as HTMLIFrameElement;
            if (iframe.dataset.tallySrc) {
              iframe.src = iframe.dataset.tallySrc;
            }
          });
      }
    };

    const win = window as unknown as { Tally?: { loadEmbeds: () => void } };
    if (typeof win.Tally !== "undefined") {
      v();
    } else if (document.querySelector(`script[src="${w}"]`) == null) {
      const s = document.createElement("script");
      s.src = w;
      s.onload = v;
      s.onerror = v;
      document.body.appendChild(s);
    }
  }, []);

  return (
    <iframe
      data-tally-src={`https://tally.so/embed/${formId}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1&formEventsForwarding=1`}
      width="100%"
      height={height}
      style={{ border: 0, margin: 0 }}
      title={title}
    ></iframe>
  );
}
