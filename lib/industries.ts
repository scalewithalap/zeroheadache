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
    id: "foundation-repair",
    name: "Foundation Repair",
    image:
      "https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline:
      "Cracks in the wall get worse every month. The homeowner calls whoever picks up first.",
    questions: [
      "Are you noticing cracks in your walls, floors, or exterior foundation?",
      "Are any doors or windows sticking or not closing properly?",
      "Is this a residential property, and do you own it?",
    ],
    outcome:
      "Collects crack locations, symptom severity, and property type, then books a structural inspection on your calendar.",
    headlinePrefix:
      "A homeowner who spots a new crack in their basement wall calls three contractors that afternoon.",
    headlineHighlight: "The one who answers first books the inspection.",
    subtitle: "Cracks, settling & structural leveling",
    problem:
      "Homeowners noticing foundation cracks, sticking doors, or uneven floors call multiple contractors within the same afternoon. Crews are out on job sites and calls go to voicemail. By the time someone calls back, the homeowner has already scheduled an inspection with a competitor.",
    solution:
      "We deploy an AI front desk that answers every inbound call instantly, collects crack locations, symptom descriptions, and property ownership, then books a structural inspection directly on the crew calendar. The lead is locked in before the homeowner dials the next contractor.",
  },
  {
    id: "basement-waterproofing",
    name: "Basement Waterproofing",
    image:
      "https://images.pexels.com/photos/32497163/pexels-photo-32497163.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline:
      "Water in the basement after a rainstorm is an emergency. The first company to answer gets the job.",
    questions: [
      "Is there standing water or active seepage in your basement right now?",
      "Have you noticed mold, mildew, or a musty smell in the lower level?",
      "Does your home currently have a sump pump or interior drainage system?",
    ],
    outcome:
      "Flags active flooding for priority dispatch and books basement assessments for moisture, mold, and drainage issues.",
    headlinePrefix:
      "A flooded basement at 2 AM causes damage every hour it sits.",
    headlineHighlight:
      "Our AI answers immediately and books your waterproofing crew.",
    subtitle: "Drainage, sump pumps & moisture barriers",
    problem:
      "Heavy rain triggers calls from panicked homeowners with flooded basements and water seeping through walls. Dispatchers are overwhelmed during storms and miss half the calls. Those homeowners call the next waterproofing company until someone answers.",
    solution:
      "We configure the AI front desk to handle concurrent storm-surge call volume, triage active flooding versus preventive assessments, and book inspection windows on the crew calendar. Homeowners get immediate guidance while the dispatch team stays focused on active jobs.",
  },
  {
    id: "packers-movers",
    name: "Packers & Movers",
    image:
      "https://images.pexels.com/photos/5025669/pexels-photo-5025669.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline:
      "A family planning a move calls the first company that picks up and gives them a date.",
    questions: [
      "Are you moving locally or long distance?",
      "How many bedrooms is your current home, and do you have any large or specialty items like a piano or safe?",
      "When is your preferred move date?",
    ],
    outcome:
      "Captures move size, distance, specialty items, and preferred date, then books an on-site estimate on your calendar.",
    headlinePrefix:
      "When a family needs to move by the end of the month, they call three movers in an hour.",
    headlineHighlight:
      "The company that answers first and confirms dates books the job.",
    subtitle: "Local, long-distance & specialty moves",
    problem:
      "People planning a move call multiple moving companies during lunch or after work. Crews are out loading trucks and cannot answer the phone. If a caller reaches voicemail, they immediately move down the list to the next company and book whoever answers first.",
    solution:
      "We deploy the AI front desk to answer every inbound call instantly, gather origin and destination details, bedroom count, specialty items, and target dates, then book an on-site or video estimate directly on your dispatch calendar.",
  },
  {
    id: "tree-services",
    name: "Tree Services & Arborists",
    image:
      "https://images.pexels.com/photos/7812853/pexels-photo-7812853.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline:
      "After a storm, a homeowner with a downed tree calls until someone answers.",
    questions: [
      "Is a tree or large limb currently blocking a driveway, road, or resting on a structure?",
      "Is this for tree removal, trimming and pruning, or stump grinding?",
      "Roughly how tall is the tree, and is it near power lines or a building?",
    ],
    outcome:
      "Prioritizes storm emergencies for same-day dispatch and books routine trimming and removal estimates on the crew calendar.",
    headlinePrefix:
      "A tree on the roof or across the driveway cannot wait until morning.",
    headlineHighlight:
      "Our AI books the emergency crew while the homeowner is still on the line.",
    subtitle: "Removal, trimming & stump grinding",
    problem:
      "Storm events flood tree service companies with emergency calls. Crews are already deployed on active removals and cannot answer the phone. Homeowners call four or five companies and book with whichever one picks up and gives them a time window.",
    solution:
      "We set up concurrent call handling so every storm call gets answered immediately. The AI confirms the hazard type, logs whether the tree is on a structure or near power lines, and books emergency dispatch or routine estimates directly onto the crew schedule.",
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
  {
    id: "pool-services",
    name: "Pool Services",
    image:
      "https://images.pexels.com/photos/12932359/pexels-photo-12932359.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline:
      "A green pool or broken pump gets booked by the first service that answers.",
    questions: [
      "Is your pool turning green or cloudy, or is the pump/filter not working?",
      "Is this for weekly maintenance or a one-time repair/opening?",
      "Is it a chlorine or saltwater pool, and roughly what size is it?",
    ],
    outcome:
      "Gathers pool type, issue severity, and location, then books a diagnostic visit or maintenance estimate on your route schedule.",
    headlinePrefix:
      "A homeowner with a green pool right before a holiday weekend calls every service in town.",
    headlineHighlight: "The company that answers first books the service slot.",
    subtitle: "Maintenance, repairs & chemical balancing",
    problem:
      "Homeowners dealing with cloudy water, malfunctioning pool heaters, or algae blooms call several pool companies in one afternoon. Techs are in the field vacuuming pools or fixing equipment, so calls go unanswered. Homeowners book whoever picks up and can get a tech out quickly.",
    solution:
      "We configure the AI front desk to answer every call immediately, collect details on pool type, equipment symptoms, and service address, then schedule a technician visit or ongoing maintenance estimate directly into your route software.",
  },
];
