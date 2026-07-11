import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { channelPages, allChannelSlugs } from "@/lib/channels";
import ChannelPageContent from "@/components/channels/details-page";

// ─────────────────────────────────────────────────────────────────────────────
// Static generation — pre-render all 12 channel pages at build time
// ─────────────────────────────────────────────────────────────────────────────
export function generateStaticParams() {
  return allChannelSlugs.map((slug) => ({ slug }));
}

export const dynamicParams = false;

// ─────────────────────────────────────────────────────────────────────────────
// Per-channel SEO metadata
// ─────────────────────────────────────────────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const channel = channelPages[slug];

  if (!channel) {
    return { title: "Channel Not Found — Zero Headache" };
  }

  const title = `${channel.name} — AI Lead Capture & Booking - Zero Headache`;
  const description = channel.subheadline;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://zeroheadache.co/channels/${slug}`,
      siteName: "Zero Headache",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: `${channel.name} — Zero Headache`,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.jpg"],
    },
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// Page component
// ─────────────────────────────────────────────────────────────────────────────
export default async function ChannelPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const channel = channelPages[slug];

  if (!channel) {
    notFound();
  }

  return <ChannelPageContent channel={channel} />;
}
