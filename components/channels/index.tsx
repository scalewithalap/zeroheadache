"use client";

import React from "react";
import { motion } from "motion/react";
import { Phone, MessageCircle, Form } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface Channel {
  slug: string;
  name: string;
  eyebrow: string;
  icon: React.ReactNode;
  description: string;
  bgImage: string;
  gradient: string;
  colSpan: string;
  rowSpan: string;
}

export default function ChannelsGrid() {
  const sectionRef = React.useRef<HTMLDivElement>(null);

  const channels: Channel[] = [
    {
      slug: "phone-voice",
      name: "Voice Call",
      eyebrow: "VOICE",
      icon: <Phone className="w-5 h-5 text-white" />,
      description:
        "Instant 24/7 phone calls answered in a warm, natural voice.",
      bgImage:
        "https://images.pexels.com/photos/23496956/pexels-photo-23496956.jpeg",
      gradient: "from-teal-900/95 via-teal-900/60 to-teal-500/20",
      colSpan: "md:col-span-2",
      rowSpan: "md:row-span-1",
    },
    {
      slug: "sms-text",
      name: "Text SMS",
      eyebrow: "TEXT",
      icon: <MessageCircle className="w-5 h-5 text-white" />,
      description:
        "Instant 24/7 text messages qualifying and scheduling leads in seconds.",
      bgImage:
        "https://images.pexels.com/photos/7968334/pexels-photo-7968334.jpeg",
      gradient: "from-indigo-900/95 via-indigo-900/60 to-indigo-500/20",
      colSpan: "md:col-span-1",
      rowSpan: "md:row-span-1",
    },
    {
      slug: "whatsapp-dms",
      name: "WhatsApp DMs",
      eyebrow: "CHAT",
      icon: (
        <div className="relative w-5 h-5 flex items-center justify-center">
          <Image
            src="/logos/whatsapp.svg"
            alt="WhatsApp"
            fill
            sizes="30px"
            className="object-contain brightness-0 invert"
          />
        </div>
      ),
      description:
        "Instant 24/7 WhatsApp DMs qualifying and scheduling leads in seconds.",
      bgImage:
        "https://images.pexels.com/photos/267392/pexels-photo-267392.jpeg",
      gradient: "from-emerald-900/95 via-emerald-900/60 to-emerald-500/20",
      colSpan: "md:col-span-1",
      rowSpan: "md:row-span-1",
    },
    {
      slug: "contact-form",
      name: "Contact Form",
      eyebrow: "WEB FORM",
      icon: <Form className="w-5 h-5 text-white" />,
      description:
        "Our AI front desk calls form leads instantly to qualify and book, 24/7.",
      bgImage:
        "https://images.unsplash.com/photo-1423666639041-f56000c27a9a?q=80&w=1174&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      gradient: "from-purple-900/95 via-purple-900/60 to-purple-500/20",
      colSpan: "md:col-span-1",
      rowSpan: "md:row-span-1",
    },
    {
      slug: "facebook-leads",
      name: "FB Leads Form",
      eyebrow: "FACEBOOK",
      icon: (
        <div className="relative w-5 h-5 flex items-center justify-center">
          <Image
            src="/logos/facebook.svg"
            alt="Facebook"
            fill
            sizes="20px"
            className="object-contain brightness-0 invert"
          />
        </div>
      ),
      description:
        "Our AI front desk calls Facebook leads instantly to qualify and book, 24/7.",
      bgImage:
        "https://images.pexels.com/photos/3850254/pexels-photo-3850254.jpeg",
      gradient: "from-blue-900/95 via-blue-900/60 to-blue-500/20",
      colSpan: "md:col-span-1",
      rowSpan: "md:row-span-1",
    },
    {
      slug: "google-lsa",
      name: "Google LSA",
      eyebrow: "ADS",
      icon: (
        <div className="relative w-5 h-5 flex items-center justify-center">
          <Image
            src="/logos/google.svg"
            alt="Google LSA"
            fill
            sizes="23px"
            className="object-contain brightness-0 invert"
          />
        </div>
      ),
      description:
        "Qualify and book Local Services Ads leads 24/7 with immediate AI-powered calls.",
      bgImage:
        "https://images.pexels.com/photos/4050291/pexels-photo-4050291.jpeg",
      gradient: "from-amber-900/95 via-amber-900/60 to-amber-500/20",
      colSpan: "md:col-span-2",
      rowSpan: "md:row-span-1",
    },
  ];

  return (
    <section
      id="channels"
      className="bg-surface py-12 md:py-18 relative overflow-hidden w-full px-2 md:px-0"
      ref={sectionRef}
    >
      <div className="mx-auto max-w-7xl w-full relative z-10">
        <div className="text-center mb-4 md:mb-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-2.5 md:mb-4"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
              Six channels, one AI
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.15 }}
            className="italic text-4xl sm:text-5xl md:text-6xl text-main mb-2.5 md:mb-3.5 leading-9.5 md:leading-none ml-2 tracking-[-0.5]"
          >
            Any Channel. Any Time.{" "}
            <span className="text-gradient-underline">Booked Instantly.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-base md:text-lg leading-tight text-muted md:leading-snug font-medium mx-auto max-w-5xl md:px-6"
          >
            Your customers do not just call anymore. They text, message, and
            fill out forms, and they expect an answer now. We cover 6 inbound
            channels with the same AI, the same qualification, the same instant
            booking. If a lead reaches out, we answer.
          </motion.p>
        </div>

        {/* 6 Channels Bento Grid */}
        <div className="grid grid-flow-row-dense grid-cols-1 md:grid-cols-4 auto-rows-75 sm:auto-rows-70 gap-4 md:gap-6">
          {channels.map((channel, idx) => (
            <motion.div
              key={channel.name}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.25,
                delay: idx * 0.05,
                ease: "easeOut",
              }}
              className={`relative rounded-3xl overflow-hidden group cursor-pointer border border-border shadow-md hover:shadow-xl transition-all duration-300 ${channel.colSpan} ${channel.rowSpan}`}
            >
              {/* Background Image */}
              <div className="absolute inset-0 w-full h-full">
                <Image
                  src={channel.bgImage}
                  alt={channel.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-200 ease-out"
                />
              </div>

              {/* Gradient Overlay */}
              <div
                className={`absolute inset-0 bg-linear-to-t ${channel.gradient} mix-blend-multiply opacity-90`}
              />
              <div
                className={`absolute inset-0 bg-linear-to-t ${channel.gradient} opacity-80`}
              />

              {/* Card Content */}
              <div className="absolute inset-0 p-4 sm:p-6 flex flex-col justify-between z-10">
                {/* Eyebrow Top & Icon */}
                <div className="flex justify-between items-start">
                  <div className="text-sm font-sans font-bold tracking-widest text-accent-3 uppercase mt-1">
                    {channel.eyebrow}
                  </div>
                  <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-sm transition-transform duration-300 group-hover:scale-110">
                    {channel.icon}
                  </div>
                </div>

                {/* Bottom Content */}
                <div className="mt-auto">
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-1 md:mb-2 leading-tight drop-shadow-md">
                    {channel.name}
                  </h3>
                  <p className="text-base md:text-lg text-white/85 leading-tight md:leading-tight font-medium mb-3 md:mb-6 drop-shadow-sm md:max-w-md w-full">
                    {channel.description}
                  </p>
                  <Link
                    href="/faq#channels-coverage"
                    aria-label={`View coverage details for ${channel.name}`}
                    className={`bg-surface text-main border border-border px-5 py-2.5 rounded-xl ${getHoverClass(channel.slug)} text-sm font-semibold transition-all shadow-sm w-fit inline-block`}
                  >
                    Channel Details
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Helper function to resolve static Tailwind hover classes based on channel slug
function getHoverClass(slug: string) {
  switch (slug) {
    case "phone-voice":
      return "hover:bg-teal-600 hover:text-white hover:border-teal-600";
    case "sms-text":
      return "hover:bg-indigo-600 hover:text-white hover:border-indigo-600";
    case "contact-form":
      return "hover:bg-purple-600 hover:text-white hover:border-purple-600";
    case "facebook-leads":
      return "hover:bg-blue-600 hover:text-white hover:border-blue-600";
    case "whatsapp-dms":
      return "hover:bg-emerald-600 hover:text-white hover:border-emerald-600";
    case "google-lsa":
      return "hover:bg-amber-600 hover:text-white hover:border-amber-600";
    default:
      return "hover:bg-zinc-100 hover:text-zinc-900";
  }
}
