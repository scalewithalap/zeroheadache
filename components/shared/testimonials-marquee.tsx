"use client";

import Image from "next/image";
import { memo } from "react";
import { BadgeCheck, Star } from "lucide-react";
import { motion } from "motion/react";

interface Testimonial {
  name: string;
  designation: string;
  avatar: string;
  text: string;
  rating: number;
  title: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Marcus Antonius",
    designation: "Owner, Weight-loss & Wellness Clinic",
    avatar: "/testimonials/marcus.webp",
    title: "Full Schedule on Autopilot",
    text: "Look I'm not a tech person at all. My front desk girl quit and I was answering phones between patients. Set this up on a Friday and by Monday it was picking up calls, booking appointments, the whole thing. I still don't fully understand how it works but my schedule's been full ever since.",
    rating: 5,
  },
  {
    name: "Sarah Jennings",
    designation: "Office Manager, Plumbing & HVAC Company",
    avatar: "/testimonials/sarah.webp",
    title: "Never Miss Another Call",
    text: "We were losing jobs because nobody could answer the phone fast enough. Tried a couple answering services — they were either too expensive or they'd mess up the details. This one actually gets it right. Customers don't even know it's not a real person half the time.",
    rating: 5,
  },
  {
    name: "David Okafor",
    designation: "Founder, Roofing Services Business",
    avatar: "/testimonials/david.webp",
    title: "CRM Integration That Just Works",
    text: "I'll be honest I almost didn't try it because I've been burned before. But we had it running in like 3 days and it connected straight to our CRM. My guys get the lead info on their phone before the customer even hangs up. That alone changed everything for us.",
    rating: 5,
  },
  {
    name: "Michael Reeves",
    designation: "Owner, Landscaping Company",
    avatar: "/testimonials/michael.webp",
    title: "Completely Transformed My Business",
    text: "I run a crew of 12 guys. I'm on job sites all day — I can't be answering the phone. Used to just let it go to voicemail and hope people called back. Most didn't. Now every call gets answered and I get a text with the details. Simple as that. Really love this company. Would recommend.",
    rating: 5,
  },
  {
    name: "James Whitfield",
    designation: "GM, Chain of Auto Repair Shops",
    avatar: "/testimonials/james.webp",
    title: "No More Missed Opportunities",
    text: "People call us all day long — oil changes, tire stuff, estimates. We used to miss maybe 30% of calls during rush hours. Now every single one gets answered and most of them get booked right on the call. My service advisors can actually focus on the cars in front of them.",
    rating: 5,
  },
  {
    name: "Nina Vasquez",
    designation: "Owner, Cleaning Services Company",
    avatar: "/testimonials/nina.webp",
    title: "Like Having a Full-Time Receptionist",
    text: "I started my cleaning business out of my apartment and I still can't afford a full-time receptionist. This answers my calls, sends quotes, books the walkthrough — all while I'm out actually cleaning houses. Best money I spend every month, hands down.",
    rating: 5,
  },
  {
    name: "Alex Drummond",
    designation: "Operations Head, Chain of Dental Practices",
    avatar: "/testimonials/alex.webp",
    title: "Incredibly Natural Conversations",
    text: "What sold me is that it doesn't sound like one of those awful robot menus. Patients actually talk to it normally and it books them in. We had an older patient call and she thought it was our new receptionist. That told me everything I needed to know.",
    rating: 5,
  },
  {
    name: "Jason Caldwell",
    designation: "Director, Property Management Company",
    avatar: "/testimonials/jason.webp",
    title: "Halved Our Response Time",
    text: "We manage about 200 units across 4 properties. Maintenance requests alone were drowning our office staff. Now tenants call, the AI logs everything, creates the ticket, and we just dispatch. Cut our response time in half without hiring anyone new.",
    rating: 5,
  },
  {
    name: "Ryan Gallagher",
    designation: "Owner, Electrical Services Business",
    avatar: "/testimonials/ryan.webp",
    title: "Unmatched Customer Support",
    text: "Had a weird issue with how it was syncing to our calendar at like 11 at night. Shot a message to support not expecting anything till morning. The support team got back to me in maybe 20 minutes and sorted it out. That kind of support doesn't exist anymore but apparently it does here.",
    rating: 5,
  },
  {
    name: "Chloe Patterson",
    designation: "VP Operations, Group of Med Spas",
    avatar: "/testimonials/chloe.webp",
    title: "Trusted with Our Patients",
    text: "I've evaluated a lot of these AI phone tools for our locations. Most of them fall apart the second a caller goes off-script. This is the first one where I actually trust it with our patients. Bookings are up, no-shows are down, and my front desk team isn't burned out anymore.",
    rating: 5,
  },
];

function TestimonialCard({
  testimonial,
}: {
  testimonial: Testimonial;
  index: number;
}) {
  return (
    <div className="testimonial-card shrink-0 w-[calc(100%-32px)] sm:w-[450px] md:w-[calc(50vw)] p-5 sm:p-6 rounded-3xl bg-surface border border-border/50 hover:border-brand/25 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col sm:flex-row gap-5 items-stretch">
      {/* Left side: Avatar Portrait */}
      <div className="relative w-full sm:w-[150px] md:w-[200px] shrink-0 rounded-2xl overflow-hidden bg-muted h-[180px] sm:h-auto">
        <Image
          src={testimonial.avatar}
          alt={testimonial.name}
          fill
          sizes="(max-width: 640px) 100vw, 200px"
          className="object-cover"
        />
      </div>

      {/* Right side: Content */}
      <div className="flex flex-col justify-between flex-1 min-w-0 py-0.5">
        <div>
          {/* Stars */}
          <div className="flex gap-0.5 mb-2 md:mb-3">
            {Array.from({ length: testimonial.rating }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-accent text-accent" />
            ))}
          </div>

          {/* Title */}
          {testimonial.title && (
            <h4 className="text-xl md:text-2xl italic font-bold font-serif text-brand leading-none mt-1 mb-2">
              {testimonial.title}.
            </h4>
          )}

          {/* Quote */}
          <p className="text-md md:text-lg text-main font-sans leading-normal mb-2 md:mb-4 wrap-break-word">
            "{testimonial.text}"
          </p>
        </div>

        {/* Author */}
        <div className="mt-auto">
          <div className="flex items-center gap-0.75 text-base sm:text-lg font-serif font-semibold text-main">
            {testimonial.name}
            <BadgeCheck className="w-5 h-5 fill-brand text-white shrink-0" />
          </div>
          <div className="text-sm md:text-base text-muted font-sans -mt-0.75">
            {testimonial.designation}
          </div>
        </div>
      </div>
    </div>
  );
}

interface TestimonialMarqueeProps {
  className?: string;
}

export const TestimonialMarquee = memo(function TestimonialMarquee({
  className,
}: TestimonialMarqueeProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`relative w-full overflow-hidden ${className || "bg-surface py-2 md:py-4"}`}
    >
      <div className="testimonial-marquee-shell mb-2 md:mb-4">
        <div className="testimonial-track-left flex w-max gap-2 md:gap-4">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex gap-2 md:gap-4">
              {TESTIMONIALS.map((t, i) => (
                <TestimonialCard
                  key={`${copy}-${i}`}
                  testimonial={t}
                  index={i}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
});
