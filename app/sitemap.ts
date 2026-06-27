import type { MetadataRoute } from "next";
import { allChannelSlugs } from "@/lib/channels";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://scalewithalap.com";
  const currentDate = new Date();

  const channelRoutes = allChannelSlugs.map((slug) => ({
    url: `/channels/${slug}`,
    priority: 0.8,
    changeFrequency: "weekly" as const,
  }));

  const routes = [
    ...channelRoutes,
    { url: "", priority: 1.0, changeFrequency: "daily" as const },
    { url: "/security", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/about", priority: 0.6, changeFrequency: "monthly" as const },
    { url: "/contact", priority: 0.6, changeFrequency: "monthly" as const },
    { url: "/results", priority: 0.6, changeFrequency: "weekly" as const },
    { url: "/book-a-call", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/me", priority: 0.8, changeFrequency: "monthly" as const },
    {
      url: "/legal/privacy-policy",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    {
      url: "/legal/terms-of-service",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    { url: "/legal/dpa", priority: 0.3, changeFrequency: "yearly" as const },
    {
      url: "/legal/subprocessors",
      priority: 0.3,
      changeFrequency: "monthly" as const,
    },
    {
      url: "/legal/cookie-policy",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    {
      url: "/legal/acceptable-use",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    {
      url: "/legal/ai-disclosure",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    {
      url: "/legal/sms-terms",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    {
      url: "/legal/call-recording",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    {
      url: "/legal/sla-terms",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    {
      url: "/legal/refund-policy",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    { url: "/legal/hipaa", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.url}`,
    lastModified: currentDate,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
