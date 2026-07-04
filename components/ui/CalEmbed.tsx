"use client";

import React, { useEffect } from "react";

interface CalNamespace {
  (...args: unknown[]): void;
  loaded?: boolean;
  ns?: Record<string, CalNamespace>;
  config?: Record<string, unknown>;
  q?: unknown[][];
}

declare global {
  interface Window {
    Cal?: CalNamespace;
  }
}

export default function CalEmbed() {
  useEffect(() => {
    const pushToQueue = (api: CalNamespace, args: unknown[]) => {
      api.q = api.q || [];
      api.q.push(args);
    };

    const doc = window.document;

    if (!window.Cal) {
      const calFunction = function (...args: unknown[]) {
        const cal = window.Cal as CalNamespace;
        if (!cal.loaded) {
          cal.ns = {};
          cal.q = cal.q || [];
          const script = doc.createElement("script");
          script.src = "https://app.cal.com/embed/embed.js";
          script.async = true;
          doc.head.appendChild(script);
          cal.loaded = true;
        }

        if (args[0] === "init") {
          const namespace = args[1];
          const api: CalNamespace = function (...subArgs: unknown[]) {
            pushToQueue(api, subArgs);
          };
          api.q = api.q || [];

          if (typeof namespace === "string") {
            cal.ns = cal.ns || {};
            cal.ns[namespace] = cal.ns[namespace] || api;
            pushToQueue(cal.ns[namespace], args);
            pushToQueue(cal, ["initNamespace", namespace]);
          } else {
            pushToQueue(cal, args);
          }
          return;
        }
        pushToQueue(cal, args);
      };

      window.Cal = calFunction as unknown as CalNamespace;
    }

    const Cal = window.Cal;
    if (Cal) {
      Cal("init", "30-min-discovery-call", { origin: "https://app.cal.com" });
      Cal.config = Cal.config || {};
      Cal.config.forwardQueryParams = true;

      const nsCal = Cal.ns?.["30-min-discovery-call"];
      if (nsCal) {
        nsCal("inline", {
          elementOrSelector: "#my-cal-inline-30-min-discovery-call",
          config: {
            layout: "month_view",
            useSlotsViewOnSmallScreen: "true",
            theme: "light",
          },
          calLink: "scalewithalap/30-min-discovery-call",
        });

        nsCal("ui", {
          theme: "light",
          cssVarsPerTheme: { light: { "cal-brand": "#0400ff" } },
          hideEventTypeDetails: false,
          layout: "month_view",
        });
      }
    }
  }, []);

  return (
    <div
      style={{ width: "100%", height: "100%", overflow: "scroll" }}
      id="my-cal-inline-30-min-discovery-call"
    />
  );
}
