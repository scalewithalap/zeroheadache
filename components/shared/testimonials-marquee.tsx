"use client";

import Image from "next/image";
import { memo } from "react";
import { Star } from "lucide-react";

interface Testimonial {
  name: string;
  designation: string;
  avatar: string;
  text: string;
  rating: number;
  verified?: boolean;
}

function VerifiedBadge() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      className="inline-block ml-0.5 -mt-px shrink-0"
      aria-label="Verified"
    >
      <path
        fill="#1d9bf0"
        d="m23 12l-2.44-2.79l.34-3.69l-3.61-.82l-1.89-3.2L12 2.96L8.6 1.5L6.71 4.69L3.1 5.5l.34 3.7L1 12l2.44 2.79l-.34 3.7l3.61.82L8.6 22.5l3.4-1.47l3.4 1.46l1.89-3.19l3.61-.82l-.34-3.69zm-12.91 4.72l-3.8-3.81l1.48-1.48l2.32 2.33l5.85-5.87l1.48 1.48z"
      />
    </svg>
  );
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Marcus Antonius",
    designation: "Owner, Wellness Clinics",
    avatar: "/testimonials/marcus.webp",
    text: "Look I'm not a tech person at all. My front desk girl quit and I was answering phones between patients. Set this up on a Saturday and by Monday it was picking up calls, booking appointments, the whole thing. I still don't fully understand how it works but my schedule's been full ever since.",
    rating: 5,
    verified: true,
  },
  {
    name: "Sarah Jennings",
    designation: "Office Manager, Plumbing & HVAC",
    avatar: "/testimonials/sarah.webp",
    text: "We were losing jobs because nobody could answer the phone fast enough. Tried a couple answering services — they were either too expensive or they'd mess up the details. This one actually gets it right. Customers don't even know it's not a real person half the time.",
    rating: 5,
  },
  {
    name: "David Okafor",
    designation: "Founder, Roofing Services",
    avatar: "/testimonials/david.webp",
    text: "I'll be honest I almost didn't try it because I've been burned before. But we had it running in like 3 days and it connected straight to our CRM. My guys get the lead info on their phone before the customer even hangs up. That alone changed everything for us.",
    rating: 5,
    verified: true,
  },
  {
    name: "Michael Reeves",
    designation: "Owner, Landscaping Company",
    avatar: "/testimonials/michael.webp",
    text: "I run a crew of 12 guys. I'm on job sites all day — I can't be answering the phone. Used to just let it go to voicemail and hope people called back. Most didn't. Now every call gets designationd and I get a text with the details. Simple as that. Really love this company. Would recommend.",
    rating: 5,
  },
  {
    name: "James Whitfield",
    designation: "GM, Auto Repair Shops",
    avatar: "/testimonials/james.webp",
    text: "People call us all day long — oil changes, tire stuff, estimates. We used to miss maybe 30% of calls during rush hours. Now every single one gets answered and most of them get booked right on the call. My service advisors can actually focus on the cars in front of them.",
    rating: 5,
    verified: true,
  },
  {
    name: "Nina Vasquez",
    designation: "Owner, Cleaning Services",
    avatar: "/testimonials/nina.webp",
    text: "I started my cleaning business out of my apartment and I still can't afford a full-time receptionist. This designations my calls, sends quotes, books the walkthrough — all while I'm out actually cleaning houses. Best money I spend every month, hands down.",
    rating: 5,
  },
  {
    name: "Alex Drummond",
    designation: "Operations Head, Dental Practice",
    avatar: "/testimonials/alex.webp",
    text: "What sold me is that it doesn't sound like one of those awful robot menus. Patients actually talk to it normally and it books them in. We had an older patient call and she thought it was our new receptionist. That told me everything I needed to know.",
    rating: 5,
    verified: true,
  },
  {
    name: "Jason Caldwell",
    designation: "Director, Property Management",
    avatar: "/testimonials/jason.webp",
    text: "We manage about 200 units across 4 properties. Maintenance requests alone were drowning our office staff. Now tenants call, the AI logs everything, creates the ticket, and we just dispatch. Cut our response time in half without hiring anyone new.",
    rating: 5,
    verified: true,
  },
  {
    name: "Ryan Gallagher",
    designation: "Owner, Electrical Contracting",
    avatar: "/testimonials/ryan.webp",
    text: "Had a weird issue with how it was syncing to our calendar at like 11 at night. Shot a message to support not expecting anything till morning. Alap himself got back to me in maybe 20 minutes and sorted it out. That kind of support doesn't exist anymore but apparently it does here.",
    rating: 5,
    verified: true,
  },
  {
    name: "Chloe Patterson",
    designation: "VP Operations, Med Spa Group",
    avatar: "/testimonials/chloe.webp",
    text: "I've evaluated a lot of these AI phone tools for our locations. Most of them fall apart the second a caller goes off-script. This is the first one where I actually trust it with our patients. Bookings are up, no-shows are down, and my front desk team isn't burned out anymore.",
    rating: 5,
    verified: true,
  },
];

function TestimonialCard({
  testimonial,
}: {
  testimonial: Testimonial;
  index: number;
}) {
  return (
    <div className="testimonial-card shrink-0 w-[300px] sm:w-[400px] md:w-[500px] p-4 sm:p-5 md:p-6 rounded-2xl bg-surface backdrop-blur-md border border-border/50 hover:border-brand/25 transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-1">
      {/* Stars */}
      <div className="flex gap-0.5 mb-2 md:mb-3">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
        ))}
      </div>

      {/* Quote */}
      <p className="text-sm md:text-base text-main font-body leading-normal mb-4 md:mb-5 wrap-break-word">
        "{testimonial.text}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-2.5 md:gap-3">
        <div className="relative w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 shrink-0 rounded-full overflow-hidden border border-brand/80 shadow-sm">
          <Image
            src={testimonial.avatar}
            alt={testimonial.name}
            fill
            sizes="50px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-0.5 text-sm md:text-base font-heading font-semibold text-main">
            {testimonial.name}
            {testimonial.verified && <VerifiedBadge />}
          </div>
          <div className="text-sm text-muted font-body">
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
  // Split testimonials into two rows
  const row1 = TESTIMONIALS.slice(0, 5);
  const row2 = TESTIMONIALS.slice(5, 10);

  return (
    <section
      className={`relative w-full overflow-hidden ${className || "bg-surface py-2 md:py-4"}`}
    >
      {/* Row 1 — scrolls left */}
      <div className="testimonial-marquee-shell mb-2 md:mb-4">
        <div className="testimonial-track-left flex w-max gap-2 md:gap-4">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex gap-2 md:gap-4">
              {row1.map((t, i) => (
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

      {/* Row 2 — scrolls right */}
      <div className="testimonial-marquee-shell">
        <div className="testimonial-track-right flex w-max gap-2 md:gap-4">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex gap-2 md:gap-4">
              {row2.map((t, i) => (
                <TestimonialCard
                  key={`${copy}-${i}`}
                  testimonial={t}
                  index={i + 5}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});
