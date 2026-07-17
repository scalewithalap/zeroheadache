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
    designation: "Owner, Weight-loss & Wellness Clinic",
    location: "Milan, Italy",
    avatar: "/testimonials/massimo.webp",
    title: "Full schedule without lifting the phone",
    text: "My front desk person quit on a Thursday. On the Friday we set this up, and by Monday morning it was booking appointments on its own. I do not really understand how it works, and I do not need to. My calendar has been full since that first week.",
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
    designation: "Owner, Landscaping Company",
    location: "Munich, Germany",
    avatar: "/testimonials/lukas.webp",
    title: "Every call gets answered now",
    text: "I run a crew of twelve and I am on sites all day. I cannot answer the phone. It used to go to voicemail, and I would hope people called back. Most did not. Now every call gets answered and I get a text with the details. That is the whole thing for me.",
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
    designation: "Owner, Cleaning Services Company",
    location: "Madrid, Spain",
    avatar: "/testimonials/lucia.webp",
    title: "Like a receptionist I can finally afford",
    text: "I started this business from my flat and I still cannot afford a full-time receptionist. This answers my calls, sends out the quotes, and books the walkthrough, all while I am out actually cleaning houses. It is the best money I spend every month.",
    rating: 5,
  },
  {
    name: "Sander de Vries",
    designation: "Operations Head, Chain of Dental Practices",
    location: "Amsterdam, Netherlands",
    avatar: "/testimonials/sander.webp",
    title: "Patients do not realise it is not a person",
    text: "What sold me is that it does not sound like one of those awful phone menus. Patients talk to it normally and it books them in. We had an older patient call last month and she asked the receptionist in our office when our new receptionist had started. She had been talking to the agent the whole time.",
    rating: 5,
  },
  {
    name: "Henrik Lindqvist",
    designation: "Director, Property Management Company",
    location: "Stockholm, Sweden",
    avatar: "/testimonials/henrik.webp",
    title: "We cut response time without hiring",
    text: "We manage about two hundred units across four properties. The maintenance requests alone were drowning our office staff. Now a tenant calls, the agent logs everything, creates the ticket, and we dispatch. We cut our response time in half, and we did not hire anyone new.",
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
    designation: "VP Operations, Group of Med Spas",
    location: "Paris, France",
    avatar: "/testimonials/camille.webp",
    title: "The first one I trust with our patients",
    text: "I have looked at a lot of these AI phone tools for our locations. Most of them fall apart the second a caller goes off script. This is the first one where I actually trust it with our patients. Bookings are up, no-shows are down, and my front desk team is not burned out anymore.",
    rating: 5,
  },
];
