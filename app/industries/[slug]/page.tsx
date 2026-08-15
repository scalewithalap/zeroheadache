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
    return { title: "Industry Not Found — Zero Headache" };
  }

  const title = `${industry.name} — AI Lead Capture & Booking with Zero Headache`;
  const description = industry.tagline;

  return {
    title,
    description,
    alternates: {
      canonical: `/industries/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://zeroheadache.co/industries/${slug}`,
      siteName: "Zero Headache",
      images: [
        {
          url: "/opengraph.webp",
          width: 1200,
          height: 630,
          alt: `${industry.name} — AI Lead Capture & Booking with Zero Headache`,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph.webp"],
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

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://zeroheadache.co",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Industries",
        item: "https://zeroheadache.co/industries",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: industry.name,
        item: `https://zeroheadache.co/industries/${slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <IndustryPageContent industry={industry} />
    </>
  );
}
