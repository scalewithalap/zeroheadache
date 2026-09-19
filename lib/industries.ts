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
  problem: string;
  solution: string;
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
    problem:
      "Buyers texting after open houses and sellers submitting inquiries at night go unanswered until the next morning. By then, they've already scheduled showings with another agent.",
    solution:
      "We deploy the AI front desk to respond to inbound calls, SMS, lead forms, and website chat. The AI front desk qualifies buyer intent, timeline, and financing status, then books appointments into the calendar and syncs with the CRM.",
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
    problem:
      "Service advisors spend their day answering phone calls about basic estimate questions instead of working on the vehicles in front of them. Callers put on hold for 60 seconds hang up and dial the next shop.",
    solution:
      "We configure the AI front desk to answer every inbound call, gather vehicle make, model, and symptoms, and reserve drop-off slots directly on the bay schedule. Advisors stay on the shop floor.",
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
    problem:
      "Property managers requesting facility cleaning walkthroughs after business hours book with whichever janitorial company responds first. By morning, the RFP is already closed.",
    solution:
      "We set up an automated intake agent that captures square footage, cleaning frequency, and facility type via phone, SMS, or web form. The agent books on-site walkthroughs into the calendar before the next bid arrives.",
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
    problem:
      "Technicians get dispatched to low-value residential calls while urgent commercial electrical contracts go unanswered. The commercial client calls the next contractor on their list.",
    solution:
      "We configure inbound routing to distinguish between emergency panel outages and scheduled rewiring estimates. The agent logs panel specs and property type into the CRM, and dispatches the right crew.",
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
    problem:
      "Callers dealing with burst pipes after hours get routed to a generic answering service that takes a message. They hang up and dial the next plumber who actually picks up.",
    solution:
      "We deploy AI voice triage to guide callers through shutting off the main water valve while simultaneously dispatching the on-call plumber. The homeowner prevents water damage, and the job is secured.",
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
    problem:
      "Extreme weather events flood the dispatch line with emergency repair calls. More than 20% of those calls drop because the line is busy. Each dropped call is a lost job.",
    solution:
      "We integrate concurrent voice handling so the AI answers every call simultaneously. It verifies property ownership, assesses system age, and logs emergency jobs directly on the dispatch board.",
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
    problem:
      "High-budget kitchen and bathroom renovation inquiries stall because project managers are on job sites all day. The homeowner moves on to a contractor who responds the same afternoon.",
    solution:
      "We deploy automated qualification to confirm homeownership, scope of renovation, and budget range. The agent schedules design consultations only with serious homeowners, so project managers stop chasing cold leads.",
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
    problem:
      "Homeowners call three or four roofers within the same hour after a storm. Calls go to voicemail because every crew is already on a roof. The first roofer who answers books the insurance inspection.",
    solution:
      "We enable 24/7 voice response to verify active leaks, record insurance claim status, and schedule inspections directly into the CRM. The inspection is locked on the calendar before the homeowner dials the next contractor.",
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
    problem:
      "Customers seeing active termite swarms or rodent activity abandon the call if put on hold for more than 90 seconds. They dial the next pest company on the list and book with whoever picks up.",
    solution:
      "We implement instant voice and SMS follow-up to identify infestation type and schedule same-day inspection visits. The agent also introduces your recurring protection plan before the call ends.",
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
    problem:
      "Photo quote requests submitted on Instagram and web forms sit unaddressed for hours while trucks are on routes. The homeowner books with whichever hauler responds with a ballpark number first.",
    solution:
      "We set up automated SMS and DM intake that receives job photos, estimates truck space requirements, and books pickup windows. The response goes out in seconds while the crew finishes the current route.",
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
    problem:
      "Sales reps drive 45 minutes to a property only to find it is rented or has a heavily shaded roof that does not qualify. Half the day is gone on a lead that was never viable.",
    solution:
      "We deploy automated qualification via web chat and SMS to verify homeownership, roof shade, and utility bill range. Only viable leads get booked on the rep's calendar, so drive time produces actual contracts.",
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
    problem:
      "Homeowners with cars trapped behind a broken torsion spring call multiple repair services until someone picks up. The first company that answers and confirms availability gets the job.",
    solution:
      "We deploy 24/7 inbound voice response to identify spring breaks, confirm door dimensions, and dispatch an emergency repair tech. The service slot is booked before the homeowner finishes calling around.",
  },
];
