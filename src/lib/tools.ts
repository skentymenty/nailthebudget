export interface Tool { slug: string; title: string; blurb: string; live: boolean; }

export const TOOLS: Tool[] = [
  { slug: 'bathroom-remodel-cost', title: 'Bathroom Remodel Cost Calculator', blurb: 'Size, finish level and scope to a realistic price range, with a line-by-line breakdown.', live: true },
  { slug: 'kitchen-remodel-cost', title: 'Kitchen Remodel Cost Calculator', blurb: 'Cabinets, counters, appliances and labor for any kitchen size.', live: false },
  { slug: 'roof-replacement-cost', title: 'Roof Replacement Cost Calculator', blurb: 'Roof area, pitch and material to a full replacement estimate.', live: false },
  { slug: 'fence-cost', title: 'Fence Cost Calculator', blurb: 'Linear feet, height and material for wood, vinyl, chain link and more.', live: false },
  { slug: 'deck-cost', title: 'Deck Cost Calculator', blurb: 'Size, decking material and railings for a new deck.', live: false },
  { slug: 'interior-painting-cost', title: 'Interior Painting Cost Calculator', blurb: 'Rooms, ceilings and trim, DIY versus hiring a painter.', live: false },
];
