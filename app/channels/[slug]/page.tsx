import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/components/Header";
import Footer from "@/components/Footer";
import { channelPages, allChannelSlugs } from "@/lib/channels";
import ChannelPageContent from "@/components/ChannelPageContent";

// ─────────────────────────────────────────────────────────────────────────────
// Static generation — pre-render all 10 channel pages at build time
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
    return { title: "Channel Not Found — Scale with Alap" };
  }

  const title = `${channel.name} — AI Lead Capture & Booking - Scale with Alap`;
  const description = channel.tagline;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://scalewithalap.com/channels/${slug}`,
      siteName: "Scale with Alap",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: `${channel.name} — Scale with Alap`,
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

  return (
    <>
      <Navbar />
      <ChannelPageContent channel={channel} />
      <Footer />
    </>
  );
}
