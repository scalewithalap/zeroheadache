export interface Testimonial {
  name: string;
  designation: string;
  location: string;
  avatar: string;
  text: string;
  rating: number;
  title: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Massimo Ferretti",
    designation: "Owner, Home Renovation Contractor",
    location: "Milan, Italy",
    avatar: "/testimonials/massimo.webp",
    title: "Full schedule without lifting the phone",
    text: "My office coordinator left on short notice. We set this up over a weekend, and by Monday morning it was qualifying renovation leads and scheduling design consultations. The calendar has been consistently booked since that first week.",
    rating: 5,
  },
  {
    name: "Aoife Brennan",
    designation: "Office Manager, Plumbing & HVAC Company",
    location: "Dublin, Ireland",
    avatar: "/testimonials/aofie.webp",
    title: "It actually gets the details right",
    text: "We were losing jobs because no one could answer fast enough. We tried two answering services. One was too expensive, the other kept getting the job details wrong and we would have to call the customer back. This one gets the details right the first time, and most callers do not realize it is not a person.",
    rating: 5,
  },
  {
    name: "Sipho Mahlangu",
    designation: "Founder, Roofing Services Business",
    location: "Johannesburg, South Africa",
    avatar: "/testimonials/sipho.webp",
    title: "The lead is in my CRM before they hang up",
    text: "I almost did not try it. I have been burned by this kind of thing before. We were live in about three days, and it connected to our CRM without me doing anything. My crews get the lead on their phones before the customer has even hung up. That part alone was worth it for us.",
    rating: 5,
  },
  {
    name: "Lukas Hoffmann",
    designation: "Owner, Junk Removal & Hauling",
    location: "Munich, Germany",
    avatar: "/testimonials/lukas.webp",
    title: "Every call gets answered now",
    text: "I run a crew of twelve and I am on jobs all day. I cannot answer the phone while loading trucks. It used to go to voicemail, and most people called someone else. Now every call gets answered, details and photos are logged, and I get a text with the booking.",
    rating: 5,
  },
  {
    name: "Hamish Caldwell",
    designation: "General Manager, Chain of Auto Repair Shops",
    location: "Manchester, UK",
    avatar: "/testimonials/hamish.webp",
    title: "My advisors can focus on the cars now",
    text: "People call us all day for oil changes, tyres, estimates. We used to miss maybe thirty percent of calls during the busy hours. Now every one of them gets answered, and most get booked on the call. My service advisors can actually focus on the cars in front of them instead of the phone.",
    rating: 5,
  },
  {
    name: "Lucía Vargas",
    designation: "Owner, Commercial Cleaning Services",
    location: "Madrid, Spain",
    avatar: "/testimonials/lucia.webp",
    title: "Like a receptionist I can finally afford",
    text: "I started this cleaning business on my own and could not afford a full-time receptionist. This answers my calls, collects facility square footage, and books walkthroughs while I am out on job sites. It is the best investment I make each month.",
    rating: 5,
  },
  {
    name: "Sander de Vries",
    designation: "Operations Head, Garage Door Repair Services",
    location: "Amsterdam, Netherlands",
    avatar: "/testimonials/sander.webp",
    title: "Customers do not realise it is not a person",
    text: "What sold me is that it does not sound like a robotic phone tree. Callers describe their broken door springs, and the agent books them into a technician window. We have had customers call back to thank our 'new office coordinator.'",
    rating: 5,
  },
  {
    name: "Henrik Lindqvist",
    designation: "Director, Real Estate Brokerage",
    location: "Stockholm, Sweden",
    avatar: "/testimonials/henrik.webp",
    title: "We cut response time without hiring",
    text: "In real estate, buyers text at 10 PM after viewing a listing. If they wait until morning, they move on. The agent replies immediately, checks their timeline and pre-approval status, and schedules the showing on the right agent's calendar.",
    rating: 5,
  },
  {
    name: "Callum Gallagher",
    designation: "Owner, Electrical Services Business",
    location: "Brisbane, Australia",
    avatar: "/testimonials/callum.webp",
    title: "Support answered me at 11 at night",
    text: "We had a strange issue with how it was syncing to our calendar at about 11 at night. I sent a message not expecting a reply till morning. They got back to me in maybe twenty minutes and had it sorted before I went to bed. I have not had support like that from a vendor in years.",
    rating: 5,
  },
  {
    name: "Camille Laurent",
    designation: "VP Operations, Solar Installation Group",
    location: "Paris, France",
    avatar: "/testimonials/camille.webp",
    title: "The first tool that reliably qualifies leads",
    text: "We tested several voice assistants for our solar campaigns. Most failed when prospects asked detailed questions about roof angles or electric bills. This agent screens eligibility cleanly, drops unqualified inquiries, and books consultations with actual homeowners.",
    rating: 5,
  },
];
