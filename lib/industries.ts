export interface IndustryItem {
  id: string;
  name: string;
  image: string;
  tagline: string;
  questions: string[];
  outcome: string;
  headlinePrefix: string;
  headlineHighlight: string;
  subtitle: string;
}

export const industries: IndustryItem[] = [
  {
    id: "realtors",
    name: "Realtors & Real Estate",
    image:
      "https://images.pexels.com/photos/7641860/pexels-photo-7641860.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline:
      "The buyer or seller who messages after hours tours with the first agent who replies.",
    questions: [
      "Are you looking to buy, sell, or schedule a property walkthrough?",
      "What is your target price range and neighborhood?",
      "Have you been pre-approved for a mortgage, or are you paying cash?",
    ],
    outcome:
      "Books showings and listing consultations while logging buyer budget and pre-approval status into your CRM.",
    headlinePrefix:
      "A buyer who messages at 9 PM tours with whoever replies first.",
    headlineHighlight: "Never let an inquiry sit in your inbox overnight.",
    subtitle: "Buyers, sellers & showings",
  },
  {
    id: "auto-repair",
    name: "Auto Repair",
    image:
      "https://images.pexels.com/photos/4489749/pexels-photo-4489749.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline: "Fill your service bays while your technicians focus on the cars.",
    questions: [
      "What is the year, make, and model of your vehicle?",
      "What symptoms are you experiencing: warning lights, strange noises, or brake issues?",
      "Do you need towing assistance, or can you drive the car in for drop-off?",
    ],
    outcome:
      "Collects vehicle details and symptoms, then reserves drop-off slots on your shop schedule.",
    headlinePrefix:
      "Customers calling with car troubles call the next garage if put on hold.",
    headlineHighlight:
      "Answer every driver instantly and reserve the service bay.",
    subtitle: "Brakes, engines & diagnostics",
  },
  {
    id: "commercial-cleaning",
    name: "Commercial Cleaning",
    image:
      "https://images.pexels.com/photos/6196238/pexels-photo-6196238.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline:
      "Book commercial walkthroughs and recurring office cleaning contracts.",
    questions: [
      "What type of facility is this: office, medical clinic, school, or retail space?",
      "What is the approximate square footage of the space?",
      "How many days per week do you require cleaning services?",
    ],
    outcome:
      "Gathers facility specs, square footage, and cleaning frequency, then books a walkthrough inspection on your calendar.",
    headlinePrefix: "Facility managers need reliable cleaning quotes fast.",
    headlineHighlight:
      "Schedule the on-site walkthrough before they look elsewhere.",
    subtitle: "Offices, janitorial & floor care",
  },
  {
    id: "electrical",
    name: "Electrical",
    image:
      "https://images.pexels.com/photos/8486936/pexels-photo-8486936.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline:
      "From emergency panel trips to full rewiring quotes, booked before you hang up.",
    questions: [
      "Is this a residential or commercial property?",
      "Is this an outage, a panel upgrade, or a scheduled installation?",
      "Do you know the current amp service on your electrical panel?",
    ],
    outcome:
      "Routes power outages and hazard calls to emergency dispatch, and schedules site visits for panel upgrades and installations.",
    headlinePrefix: "A tripped breaker panel at midnight. A quote by morning.",
    headlineHighlight: "Both booked before your competitor answers.",
    subtitle: "Wiring, panels & repairs",
  },
  {
    id: "plumbing",
    name: "Plumbing",
    image:
      "https://images.pexels.com/photos/34938441/pexels-photo-34938441.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline: "Stop the damage and book the dispatch on the first call.",
    questions: [
      "Is there an active leak or water backup right now?",
      "Have you shut off the water at the main valve?",
      "Is the problem affecting one fixture or the entire property?",
    ],
    outcome:
      "Guides the caller to the main shut-off valve while booking the emergency dispatch.",
    headlinePrefix: "An active burst pipe causes damage every minute.",
    headlineHighlight:
      "Our AI answers immediately and dispatches your on-call technician.",
    subtitle: "Pipes, drains & water heaters",
  },
  {
    id: "hvac",
    name: "HVAC",
    image:
      "https://images.pexels.com/photos/5463587/pexels-photo-5463587.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline:
      "No heat in winter or AC failure in summer. Booked in seconds, day or night.",
    questions: [
      "Are you without heating or cooling right now?",
      "Do you own the property or are you renting?",
      "How old is your current heating or cooling system?",
    ],
    outcome:
      "Routes urgent system failures to your on-call technicians and books diagnostic visits into open calendar slots.",
    headlinePrefix: "No heat in January or no AC in July.",
    headlineHighlight: "Your phone lines stay open and answered 24/7.",
    subtitle: "Heating, ventilation & AC",
  },
  {
    id: "home-renovation",
    name: "Home Renovation",
    image:
      "https://images.pexels.com/photos/4981799/pexels-photo-4981799.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline:
      "Qualify project scope, budget, and timeline before scheduling consultations.",
    questions: [
      "What type of renovation project is this: kitchen, bathroom, basement, or full addition?",
      "Do you own the home, and do you have an estimated budget range in mind?",
      "What is your ideal start date for construction?",
    ],
    outcome:
      "Confirms property ownership, renovation scope, and budget expectations before booking on-site estimates.",
    headlinePrefix:
      "High-ticket renovation projects start with a timely conversation.",
    headlineHighlight:
      "Qualify renovation scope and schedule the design consultation.",
    subtitle: "Kitchens, baths & additions",
  },
  {
    id: "roofers",
    name: "Roofers",
    image:
      "https://images.pexels.com/photos/37704251/pexels-photo-37704251.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline:
      "Beat competing roofers to the storm inspection and the insurance claim.",
    questions: [
      "What is your roof material: asphalt shingle, metal, or tile?",
      "Do you have active interior leaks or visible storm damage?",
      "Have you already filed an insurance claim for this repair?",
    ],
    outcome:
      "Flags active roof leaks for priority inspection and books the assessment before adjusters arrive.",
    headlinePrefix:
      "After a storm, homeowners call several roofers in an hour.",
    headlineHighlight: "The contractor who inspects first secures the job.",
    subtitle: "Storm damage, leaks & replacements",
  },
  {
    id: "pest-control",
    name: "Pest Control",
    image:
      "https://images.pexels.com/photos/4176305/pexels-photo-4176305.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline:
      "Same-day dispatch for active infestations. Recurring service plans on schedule.",
    questions: [
      "What pest activity are you seeing: termites, rodents, ants, or bed bugs?",
      "Is this for a single-family home, apartment, or commercial building?",
      "Are you looking for a one-time treatment or an ongoing prevention plan?",
    ],
    outcome:
      "Schedules same-day inspections for active pests and introduces your recurring maintenance plans.",
    headlinePrefix: "Homeowners do not wait when they find termites.",
    headlineHighlight: "They book with the first company that answers.",
    subtitle: "Termites, rodents & treatments",
  },
  {
    id: "junk-removal",
    name: "Junk Removal",
    image:
      "https://images.pexels.com/photos/15432186/pexels-photo-15432186.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline: "Turn photo DMs and haul inquiries into booked truck slots.",
    questions: [
      "What items do you need hauled away, and roughly how many truckloads?",
      "Are the items located inside the property, on the curb, or in a garage?",
      "What date do you need the removal completed by?",
    ],
    outcome:
      "Collects job details and photos via SMS or DM, provides baseline estimate ranges, and books pickup windows.",
    headlinePrefix: "Estate cleanouts and remodel debris move quickly.",
    headlineHighlight:
      "Capture the haul before the homeowner calls another truck.",
    subtitle: "Cleanouts, hauling & disposal",
  },
  {
    id: "solar",
    name: "Solar Installation",
    image:
      "https://images.pexels.com/photos/4254162/pexels-photo-4254162.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline:
      "Qualify homeowners and roof conditions before your reps drive out.",
    questions: [
      "What is your average monthly electric bill?",
      "Do you own your home, and is your roof shaded by trees?",
      "Roughly how old is your current roof?",
    ],
    outcome:
      "Filters out renters and unsuitable roofs before booking site consultations on your reps' calendars.",
    headlinePrefix: "Unqualified solar leads waste hours of drive time.",
    headlineHighlight:
      "Qualify roof suitability and utility bills before scheduling.",
    subtitle: "Panels, batteries & consultations",
  },
  {
    id: "garage-door-repair",
    name: "Garage Door Repair",
    image:
      "https://images.pexels.com/photos/8986038/pexels-photo-8986038.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline: "Broken springs and trapped cars booked on the first ring.",
    questions: [
      "Is your car currently trapped inside the garage?",
      "Did a spring snap, or is the opener motor not responding?",
      "Is this a single or double-car garage door?",
    ],
    outcome:
      "Prioritizes trapped vehicles for emergency tech routing and books replacement quotes directly into your CRM.",
    headlinePrefix: "A homeowner with a car trapped inside needs help now.",
    headlineHighlight: "Our AI books the repair window within seconds.",
    subtitle: "Springs, openers & track repairs",
  },
];
