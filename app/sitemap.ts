import type { MetadataRoute } from "next";
import { industries } from "@/lib/industries";
import { SHOW_ALL_LEGAL_PAGES } from "@/lib/feature-flags";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://zeroheadache.co";
  const currentDate = new Date();

  const industryRoutes = industries.map((ind) => ({
    url: `/industries/${ind.id}`,
    priority: 0.8,
    changeFrequency: "weekly" as const,
  }));


  const coreLegalRoutes = [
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
    {
      url: "/legal/cookie-policy",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    {
      url: "/legal/refund-policy",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
  ];

  const extendedLegalRoutes = [
    {
      url: "/legal/security",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    {
      url: "/legal/whatsapp",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    {
      url: "/legal/dpdp",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    {
      url: "/legal/ccpa",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    {
      url: "/legal/gdpr",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    {
      url: "/legal/accessibility",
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
  ];

  const legalRoutes = SHOW_ALL_LEGAL_PAGES
    ? [...coreLegalRoutes, ...extendedLegalRoutes]
    : coreLegalRoutes;

  const routes = [
    ...industryRoutes,
    { url: "", priority: 1.0, changeFrequency: "daily" as const },
    { url: "/about", priority: 0.6, changeFrequency: "monthly" as const },
    { url: "/contact", priority: 0.6, changeFrequency: "monthly" as const },
    { url: "/pricing", priority: 0.9, changeFrequency: "weekly" as const },
    /* { url: "/case-studies", priority: 0.8, changeFrequency: "weekly" as const }, */
    { url: "/faq", priority: 0.7, changeFrequency: "weekly" as const },
    {
      url: "/integrations",
      priority: 0.7,
      changeFrequency: "weekly" as const,
    },
    {
      url: "/solutions",
      priority: 0.7,
      changeFrequency: "weekly" as const,
    },
    { url: "/book-a-call", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/llm-info", priority: 0.5, changeFrequency: "monthly" as const },
    { url: "/industries", priority: 0.8, changeFrequency: "weekly" as const },
    { url: "/try-our-ai", priority: 0.9, changeFrequency: "weekly" as const },
    ...legalRoutes,
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.url}`,
    lastModified: currentDate,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
