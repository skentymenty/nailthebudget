export interface Tool { slug: string; title: string; short: string; blurb: string; icon: string; live: boolean; }

export const TOOLS: Tool[] = [
  { slug: 'bathroom-remodel-cost', title: 'Bathroom Remodel Cost Calculator', short: 'Bathroom', icon: '🛁', blurb: 'Size, finish level and scope to a realistic price range, with a line-by-line breakdown.', live: true },
  { slug: 'kitchen-remodel-cost', title: 'Kitchen Remodel Cost Calculator', short: 'Kitchen', icon: '🍳', blurb: 'Cabinets, counters, appliances and labor for any kitchen size.', live: true },
  { slug: 'roof-replacement-cost', title: 'Roof Replacement Cost Calculator', short: 'Roof', icon: '🏠', blurb: 'Home size, pitch and material to a full replacement estimate.', live: true },
  { slug: 'fence-cost', title: 'Fence Cost Calculator', short: 'Fence', icon: '🪵', blurb: 'Length, height, material and gates for wood, vinyl, chain link and metal.', live: true },
  { slug: 'deck-cost', title: 'Deck Cost Calculator', short: 'Deck', icon: '🌿', blurb: 'Size, decking material, height, railings and stairs.', live: true },
  { slug: 'interior-painting-cost', title: 'Interior Painting Cost Calculator', short: 'Painting', icon: '🎨', blurb: 'Walls, ceilings and trim, and what you save doing it yourself.', live: true },
  { slug: 'flooring-cost', title: 'Flooring Cost Calculator', short: 'Flooring', icon: '🪚', blurb: 'Vinyl plank, laminate, hardwood, tile or carpet for any room size, with removal and stairs.', live: true },
  { slug: 'window-replacement-cost', title: 'Window Replacement Cost Calculator', short: 'Windows', icon: '🪟', blurb: 'Number of windows, frame material, style and glass, including bay and bow windows.', live: true },
  { slug: 'hvac-replacement-cost', title: 'HVAC Replacement Cost Calculator', short: 'HVAC', icon: '❄️', blurb: 'AC, furnace, heat pump or mini-split by home size, efficiency and ductwork.', live: true },
];
export const LIVE = TOOLS.filter((t) => t.live);
