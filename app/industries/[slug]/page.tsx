import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { industries } from "@/lib/industries";
import IndustryPageContent from "@/components/industries/details-page";

export function generateStaticParams() {
  return industries.map((ind) => ({ slug: ind.id }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = industries.find((ind) => ind.id === slug);

  if (!industry) {
    return { title: "Industry Not Found — Scale with Alap" };
  }

  const title = `${industry.name} — AI Voice Solutions - Scale with Alap`;
  const description = industry.tagline;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://scalewithalap.com/industries/${slug}`,
      siteName: "Scale with Alap",
      images: [
        {
          url: industry.image || "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: `${industry.name} — Scale with Alap`,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [industry.image || "/og-image.jpg"],
    },
  };
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = industries.find((ind) => ind.id === slug);

  if (!industry) {
    notFound();
  }

  return <IndustryPageContent industry={industry} />;
}
