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
    name: "Travis Holloway",
    designation: "Owner, Foundation Repair Company",
    location: "Houston, USA",
    avatar: "/testimonials/sipho.webp",
    title: "We stopped losing leads to voicemail",
    text: "My crews are out on jobs from 7 AM until dark. We used to miss calls from homeowners who noticed new cracks and needed an inspection. Now every call is answered, the crack details are logged, and the inspection is on our calendar before the homeowner calls the next contractor.",
    rating: 5,
  },
  {
    name: "Colin MacLeod",
    designation: "General Manager, Basement Waterproofing Services",
    location: "Toronto, Canada",
    avatar: "/testimonials/hamish.webp",
    title: "Storm calls no longer overwhelm our line",
    text: "During heavy rain our phones used to ring off the hook and we missed a third of the calls. The AI handles the surge, figures out who has standing water right now versus who wants a preventive assessment, and fills the crew schedule. We secured 40 bookings in one week after a bad storm.",
    rating: 5,
  },
  {
    name: "Aoife Brennan",
    designation: "Operations Manager, Packers & Movers",
    location: "Dublin, Ireland",
    avatar: "/testimonials/aofie.webp",
    title: "We lock in moving dates before competitors call back",
    text: "When people are moving, they call three or four companies in a row. My dispatchers were out on jobs or helping crews pack trucks, so calls went to voicemail. The AI answers right away, captures move dates, bedroom count, and inventory details, and puts the estimate straight onto our calendar.",
    rating: 5,
  },
  {
    name: "Callum Gallagher",
    designation: "Owner, Tree Service & Arborist Company",
    location: "Brisbane, Australia",
    avatar: "/testimonials/callum.webp",
    title: "After storms, every call gets answered now",
    text: "We get hammered with calls after big storms. My guys are all up in trees or running chainsaws and cannot answer. The AI picks up every call, confirms if a tree is on a roof or just needs trimming, and books the crew for the next available window. We filled three days of work in one afternoon.",
    rating: 5,
  },
  {
    name: "Sipho Mahlangu",
    designation: "Owner, Pool Maintenance & Repair Services",
    location: "Johannesburg, South Africa",
    avatar: "/testimonials/sipho.webp",
    title: "Pump repairs and opening calls get scheduled instantly",
    text: "In the summer peak, calls come in back-to-back while my techs are on routes vacuuming pools or fixing motors. We used to miss people with green pools or broken pumps. Now the AI answers on the first ring, collects the pool details, and slots the diagnostic visit right into our route schedule.",
    rating: 5,
  },
  {
    name: "Emma Richardson",
    designation: "Operations Head, Garage Door Repair Services",
    location: "Manchester, UK",
    avatar: "/testimonials/sander.webp",
    title: "Trapped car calls get handled in seconds",
    text: "When a spring snaps at 7 AM and someone's car is stuck in the garage, they call everyone until someone picks up. The AI answers on the first ring, confirms the problem, checks the door size, and books our nearest tech. Customers have called back to thank our 'new receptionist.'",
    rating: 5,
  },
];
