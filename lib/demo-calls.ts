export interface DemoCallData {
  industryId: string;
  industryName: string;
  audioSlug: string; // filename slug (handles garagedoor vs garage-door mismatch)
  inboundGradient: [string, string, string];
  outboundGradient: [string, string, string];
}

export const demoCallsData: DemoCallData[] = [
  {
    industryId: "foundation-repair",
    industryName: "Foundation Repair",
    audioSlug: "foundation-repair",
    // Inbound: Fiery Terracotta Orange + Radiant Sunburst Gold + Deep Earth
    inboundGradient: ["#ea580c", "#facc15", "#451a03"],
    // Outbound: Royal Indigo Violet + Warm Peach Tangerine + Midnight Navy
    outboundGradient: ["#4f46e5", "#fb923c", "#1e1b4b"],
  },
  {
    industryId: "basement-waterproofing",
    industryName: "Basement Waterproofing",
    audioSlug: "basement-waterproofing",
    // Inbound: Electric Ocean Blue + Luminous Golden Lime + Dark Slate
    inboundGradient: ["#0284c7", "#facc15", "#0f172a"],
    // Outbound: Emerald Teal + Vivid Coral Pink + Deep Marine
    outboundGradient: ["#0d9488", "#f43f5e", "#042f2e"],
  },
  {
    industryId: "packers-movers",
    industryName: "Packers & Movers",
    audioSlug: "packers-movers",
    // Inbound: Vibrant Tangerine + Electric Violet Blue + Deep Mahogany
    inboundGradient: ["#f97316", "#6366f1", "#431407"],
    // Outbound: Radiant Magenta Pink + Warm Golden Honey + Royal Plum
    outboundGradient: ["#ec4899", "#facc15", "#4a044e"],
  },
  {
    industryId: "tree-services",
    industryName: "Tree Services",
    audioSlug: "tree-services",
    // Inbound: Lush Forest Emerald + Warm Amber Gold + Deep Evergreen
    inboundGradient: ["#059669", "#f59e0b", "#064e3b"],
    // Outbound: Electric Violet + Radiant Mint Emerald + Deep Amethyst
    outboundGradient: ["#7c3aed", "#10b981", "#2e1065"],
  },
  {
    industryId: "garage-door-repair",
    industryName: "Garage Door Repair",
    audioSlug: "garagedoor-repair", // audio filename in public/calls/ is garagedoor-repair.mp3
    // Inbound: Neon Violet Purple + Hot Sunset Coral + Deep Obsidian
    inboundGradient: ["#8b5cf6", "#f43f5e", "#18181b"],
    // Outbound: Electric Turquoise Cyan + Fiery Amber Orange + Deep Ocean Navy
    outboundGradient: ["#06b6d4", "#f97316", "#083344"],
  },
  {
    industryId: "pool-services",
    industryName: "Pool Services",
    audioSlug: "pool-services",
    // Inbound: Tropical Azure Blue + Radiant Sun Gold + Deep Abyss
    inboundGradient: ["#0284c7", "#facc15", "#0c4a6e"],
    // Outbound: Sapphire Blue + Hot Rose Coral + Midnight Navy
    outboundGradient: ["#2563eb", "#fb7185", "#172554"],
  },
];
