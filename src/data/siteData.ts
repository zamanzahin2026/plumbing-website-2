export interface TradeService {
  n: string;
  title: string;
  text: string;
  price: string;
  iconPaths: string[];
  footerLabel: string;
}

export interface TriageScenario {
  label: string;
  sev: number;
  badge: string;
  eta: string;
  why: string;
  next10: string;
  showBook?: boolean;
}

export interface BallparkJob {
  name: string;
  range: [number, number];
}

export interface BallparkHome {
  name: string;
  multiplier: number;
}

export interface ZipDistrict {
  zip: string;
  district: string;
  slot: string;
  eta: string;
  blockIndex: number;
}

export interface ProcessPanel {
  step: string;
  title: string;
  text: string;
  metricLabel: string;
  metric: string;
  panelBg: string;
  textColor: string;
  metricColor: string;
  gridColor: string;
  iconPath: string;
}

export interface ReviewTicket {
  id: string;
  cat: string;
  quote: string;
  name: string;
  area: string;
}

export interface PlanTier {
  tag: string;
  badge?: string;
  featured?: boolean;
  price: string;
  items: string[];
}

export interface FaqItem {
  n: string;
  q: string;
  a: string;
}

export const PHONE_DISPLAY = '(555) 014-0900';
export const PHONE_HREF = 'tel:5550140900';
export const PHONE_ICON_PATH =
  'M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z';

export const NAV_LINKS = [
  { label: 'EMERGENCY', href: '#triage' },
  { label: 'SERVICES', href: '#services' },
  { label: 'PRICING', href: '#ballpark' },
  { label: 'ABOUT', href: '#proof' },
  { label: 'REVIEWS', href: '#voices' },
  { label: 'CONTACT', href: '#footer' },
];

export const TICKER_ITEMS = [
  'LICENSED MP-44812 · INSURED · BONDED',
  'AVG RESPONSE 47 MIN',
  '4.9 ★ · 2140 REVIEWS',
  '24/7 EMERGENCY LINE',
  'UPFRONT WRITTEN PRICES',
  '12400 JOBS CLOSED',
  'FINANCING 0% · 12 MO',
];

export const TRIAGE_SCENARIOS: TriageScenario[] = [
  {
    label: 'BURST PIPE',
    sev: 5,
    badge: 'NOW',
    eta: 'ON THE WAY IN 45 MIN',
    why: "Water where it shouldn't be does $1k of damage an hour.",
    next10:
      'Shut the main valve (usually by the meter). Open the lowest tap to drain. Move electronics off the floor.',
  },
  {
    label: 'NO HEAT',
    sev: 4,
    badge: 'TONIGHT',
    eta: 'TONIGHT, WITHIN THE HOUR',
    why: 'Below 40°F outside, pipes can freeze by morning.',
    next10:
      'Check the thermostat batteries and the furnace switch (looks like a light switch). Open the vents.',
  },
  {
    label: 'NO HOT WATER',
    sev: 3,
    badge: 'TODAY',
    eta: 'SAME DAY',
    why: 'A leaking tank is an emergency.',
    next10:
      'Look at the water heater: pilot out? Breaker tripped? Puddle underneath?',
  },
  {
    label: 'AC DEAD IN A HEATWAVE',
    sev: 4,
    badge: 'TONIGHT',
    eta: 'TODAY, WITHIN 3 HOURS',
    why: 'Heat is a health risk for kids and the elderly.',
    next10:
      "Set the thermostat to OFF for 30 min, check the outdoor unit isn't buried, replace the filter.",
  },
  {
    label: 'SLOW DRAIN OR GURGLE',
    sev: 1,
    badge: 'CAN WAIT',
    eta: 'NEXT OPEN SLOT',
    why: 'Gurgling in two rooms means a main line, not a sink.',
    next10:
      'Skip the chemicals. Boiling water, then a plunger. Note which fixtures gurgle together.',
    showBook: true,
  },
  {
    label: 'GAS SMELL',
    sev: 5,
    badge: 'NOW',
    eta: 'IMMEDIATELY AFTER THE UTILITY',
    why: 'Never a wait-and-see.',
    next10:
      "Leave the house. Don't flip switches. Call your gas utility first, then us.",
  },
];

export const TRADE_SERVICES: TradeService[] = [
  {
    n: '01 / 06',
    title: 'HEATING',
    footerLabel: 'Heating',
    text: 'Furnaces, boilers, heat pumps. Repair tonight, replace on a written quote.',
    price: 'from $149',
    iconPaths: [
      'M20 90 V30 H80 V90 Z',
      'M35 90 V60 H65 V90',
      'M40 45 h20',
      'M30 20 v10 M50 12 v18 M70 20 v10',
    ],
  },
  {
    n: '02 / 06',
    title: 'COOLING',
    footerLabel: 'Cooling',
    text: 'AC repair, refrigerant, full system swaps sized to the house, not the catalog.',
    price: 'from $129',
    iconPaths: [
      'M10 35 H90 V65 H10 Z',
      'M20 65 v15 M80 65 v15',
      'M25 50 h50',
      'M30 80 q20 15 40 0',
    ],
  },
  {
    n: '03 / 06',
    title: 'PLUMBING',
    footerLabel: 'Plumbing',
    text: 'Leaks, drains, fixtures, re-pipes. Cast iron to PEX without opening every wall.',
    price: 'from $119',
    iconPaths: [
      'M10 30 H50 Q60 30 60 40 V70 Q60 80 70 80 H90',
      'M45 25 v10 M55 25 v10',
      'M75 75 v10 M85 75 v10',
    ],
  },
  {
    n: '04 / 06',
    title: 'WATER HEATERS',
    footerLabel: 'Water heaters',
    text: 'Tank and tankless. Same-day install, old unit hauled away.',
    price: 'from $1,290',
    iconPaths: [
      'M30 15 H70 Q80 15 80 25 V85 Q80 92 70 92 H30 Q20 92 20 85 V25 Q20 15 30 15 Z',
      'M40 15 v-8 M60 15 v-8',
      'M35 40 h30 M35 55 h30',
    ],
  },
  {
    n: '05 / 06',
    title: 'DRAINS & SEWER',
    footerLabel: 'Drains & sewer',
    text: 'Camera first, then the fix. Hydro-jetting, trenchless liners, no guessing.',
    price: 'from $160',
    iconPaths: [
      'M10 40 H90',
      'M50 40 V70 Q50 85 65 85 H90',
      'M20 40 q15 -25 30 0 q15 -25 30 0',
    ],
  },
  {
    n: '06 / 06',
    title: 'INDOOR AIR',
    footerLabel: 'Indoor air',
    text: 'Filtration, humidity, duct sealing. Breathe the house you paid for.',
    price: 'from $249',
    iconPaths: [
      'M15 35 q20 -15 40 0 t40 0',
      'M15 55 q20 -15 40 0 t40 0',
      'M15 75 q20 -15 40 0 t40 0',
    ],
  },
];

export const BALLPARK_JOBS: BallparkJob[] = [
  { name: 'Furnace repair', range: [150, 480] },
  { name: 'AC repair', range: [130, 520] },
  { name: 'Water heater (tank)', range: [1186, 2232] },
  { name: 'Tankless water heater', range: [2838, 4707] },
  { name: 'Drain clearing', range: [190, 420] },
  { name: 'Sewer camera + jet', range: [377, 1055] },
  { name: 'Re-pipe (PEX)', range: [3858, 10565] },
  { name: 'Heat pump install', range: [6708, 14377] },
];

export const BALLPARK_HOMES: BallparkHome[] = [
  { name: 'Condo / apt', multiplier: 0.894 },
  { name: 'Single family', multiplier: 1.0 },
  { name: 'Large home 3,000+ sq ft', multiplier: 1.385 },
];

export const MAP_BLOCKS: [number, number, number, number][] = [
  [6, 6, 14, 13],
  [25, 8, 17, 16],
  [44, 7, 16, 15],
  [60, 6, 15, 14],
  [79, 8, 14, 13],
  [8, 25, 17, 16],
  [24, 24, 16, 15],
  [43, 26, 15, 14],
  [62, 25, 14, 13],
  [78, 24, 17, 16],
  [7, 44, 16, 15],
  [26, 43, 15, 14],
  [42, 42, 14, 13],
  [61, 44, 17, 16],
  [80, 43, 16, 15],
  [6, 60, 15, 14],
  [25, 62, 14, 13],
  [44, 61, 17, 16],
  [60, 60, 16, 15],
  [79, 62, 15, 14],
  [8, 79, 14, 13],
  [24, 78, 17, 16],
  [43, 80, 16, 15],
  [62, 79, 15, 14],
  [78, 78, 14, 13],
];

export const MAP_ARTERIALS = [
  { d: 'M4 30 H96', dur: '9s', delay: '0s' },
  { d: 'M50 4 V96', dur: '11.5s', delay: '-2s' },
  { d: 'M4 70 H96', dur: '14s', delay: '-4s' },
  { d: 'M30 4 V96', dur: '16.5s', delay: '-6s' },
  { d: 'M70 4 V96', dur: '19s', delay: '-8s' },
];

export const ZIP_DIRECTORY: Record<string, ZipDistrict> = {
  '30318': {
    zip: '30318',
    district: 'WESTSIDE & WEST END',
    slot: 'TUE 4:00 PM',
    eta: 'UNDER 40 MIN',
    blockIndex: 10,
  },
  '30030': {
    zip: '30030',
    district: 'DECATUR',
    slot: 'TUE 4:30 PM',
    eta: 'UNDER 45 MIN',
    blockIndex: 14,
  },
  '30316': {
    zip: '30316',
    district: 'EAST ATLANTA',
    slot: 'TUE 5:15 PM',
    eta: 'UNDER 35 MIN',
    blockIndex: 18,
  },
  '30319': {
    zip: '30319',
    district: 'BROOKHAVEN',
    slot: 'WED 9:00 AM',
    eta: 'UNDER 45 MIN',
    blockIndex: 3,
  },
  '30307': {
    zip: '30307',
    district: 'KIRKWOOD & CANDLER',
    slot: 'TUE 3:45 PM',
    eta: 'UNDER 35 MIN',
    blockIndex: 13,
  },
  '30315': {
    zip: '30315',
    district: 'GRANT PARK',
    slot: 'TUE 3:30 PM',
    eta: 'UNDER 30 MIN',
    blockIndex: 17,
  },
  '30306': {
    zip: '30306',
    district: 'VIRGINIA HIGHLAND',
    slot: 'TUE 4:15 PM',
    eta: 'UNDER 35 MIN',
    blockIndex: 8,
  },
  '30309': {
    zip: '30309',
    district: 'MIDTOWN',
    slot: 'TUE 3:15 PM',
    eta: 'UNDER 25 MIN',
    blockIndex: 7,
  },
  '30305': {
    zip: '30305',
    district: 'BUCKHEAD',
    slot: 'TUE 5:00 PM',
    eta: 'UNDER 40 MIN',
    blockIndex: 2,
  },
  '30312': {
    zip: '30312',
    district: 'OLD FOURTH WARD',
    slot: 'TUE 4:00 PM',
    eta: 'UNDER 30 MIN',
    blockIndex: 12,
  },
  '30324': {
    zip: '30324',
    district: 'MORNINGSIDE',
    slot: 'TUE 4:45 PM',
    eta: 'UNDER 40 MIN',
    blockIndex: 9,
  },
  '30310': {
    zip: '30310',
    district: 'WESTVIEW',
    slot: 'TUE 5:30 PM',
    eta: 'UNDER 45 MIN',
    blockIndex: 16,
  },
};

export const PROCESS_PANELS: ProcessPanel[] = [
  {
    step: 'STEP 01 / 04',
    title: 'YOU CALL',
    text: 'A person answers — licensed, not a call center. Two questions, a severity, a slot. Under two minutes.',
    metricLabel: 'TIME ON THE PHONE',
    metric: '02:00',
    panelBg: 'var(--c-ground)',
    textColor: 'var(--c-ink)',
    metricColor: 'var(--c-brass)',
    gridColor: 'rgba(237, 231, 218, 0.07)',
    iconPath: PHONE_ICON_PATH,
  },
  {
    step: 'STEP 02 / 04',
    title: 'WE DIAGNOSE',
    text: "Camera, gauges, meters. We show you the reading, not a story. The fix is written before it's started.",
    metricLabel: 'TO A WRITTEN FIX',
    metric: '00:40',
    panelBg: 'var(--c-ink)',
    textColor: 'var(--c-ground)',
    metricColor: 'var(--c-dark-copper)',
    gridColor: 'rgba(10, 11, 13, 0.07)',
    iconPath: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 5v4l3 2M2 12h3m14 0h3M12 2v3',
  },
  {
    step: 'STEP 03 / 04',
    title: 'WE FIX IT',
    text: 'Parts on the truck for 9 in 10 jobs. Shoe covers, drop cloths, and the old part in a bag for you.',
    metricLabel: 'AVERAGE ON SITE',
    metric: '01:30',
    panelBg: 'var(--c-copper)',
    textColor: 'var(--c-ground)',
    metricColor: 'var(--c-ink)',
    gridColor: 'rgba(10, 11, 13, 0.07)',
    iconPath:
      'M14 6a4 4 0 0 0-5.3 5.3L3 17v4h4l5.7-5.7A4 4 0 0 0 18 10l-2.5 2.5-2-2L16 8z',
  },
  {
    step: 'STEP 04 / 04',
    title: 'WE STAND BY IT',
    text: "Written warranty, one number to call, a follow-up text at day 7. If it isn't right, we come back free.",
    metricLabel: 'FOLLOW-UP',
    metric: '07 D',
    panelBg: 'var(--c-steel)',
    textColor: 'var(--c-ink)',
    metricColor: 'var(--c-safety)',
    gridColor: 'rgba(237, 231, 218, 0.07)',
    iconPath: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zm-3 9l2 2 4-4',
  },
];

export const MANIFESTO_TEXT =
  "A furnace doesn't fail at a convenient hour. Pipes don't burst on a weekday. So we built a company around the moment things go wrong: a person on the phone, a truck already stocked, a price on paper before a single tool comes out. That's it. That's the whole trick.";

export const PROOF_STATS = [
  { value: 46, decimals: 0, unit: 'MIN', caption: 'average response, day or night', isSafety: false },
  {
    value: 12128,
    decimals: 0,
    unit: 'JOBS',
    caption: 'closed since 2009, 91% on the first visit',
    isSafety: false,
  },
  { value: 4.8, decimals: 1, unit: '★', caption: 'from 2,140 verified reviews', isSafety: false },
  {
    value: 0,
    decimals: 0,
    unit: 'SURPRISES',
    caption: 'written price before work starts',
    isSafety: true,
  },
];

export const REVIEW_TICKETS: ReviewTicket[] = [
  {
    id: 'TICKET 2411',
    cat: 'PLUMBING · EMERGENCY',
    quote:
      '“Burst pipe at 2am. Tech was here at 2:47, water off by 2:50, and I had a written price before he touched a wrench.”',
    name: 'Hannah R.',
    area: 'GRANT PARK',
  },
  {
    id: 'TICKET 2448',
    cat: 'HEATING · FURNACE REPAIR',
    quote:
      "“Two other companies wanted to replace the furnace. TrueFlow found a $180 igniter. That's the whole review.”",
    name: 'Derek T.',
    area: 'DECATUR',
  },
  {
    id: 'TICKET 2485',
    cat: 'SEWER · CAMERA',
    quote:
      '“They showed me the sewer camera feed on a tablet and explained every foot of it. No fear tactics, just the reading.”',
    name: 'Anita S.',
    area: 'KIRKWOOD',
  },
  {
    id: 'TICKET 2522',
    cat: 'HEATING · HEAT PUMP INSTALL',
    quote:
      '“Heat pump quote was $2k under the big-name guys and the install crew cleaned better than my cleaner.”',
    name: 'The Okafors',
    area: 'BROOKHAVEN',
  },
  {
    id: 'TICKET 2559',
    cat: 'WATER HEATER',
    quote:
      "“I've used them four times. Same price they said on the phone, every time. That doesn't happen.”",
    name: 'Carlos M.',
    area: 'EAST ATLANTA',
  },
];

export const PLAN_TIERS: PlanTier[] = [
  {
    tag: '01 · BASELINE',
    price: '$9',
    items: ['1 tune-up a year', '10% off repairs', 'no after-hours fee'],
  },
  {
    tag: '02 · HOMEOWNER',
    badge: 'MOST HOMES',
    featured: true,
    price: '$19',
    items: ['2 tune-ups', '15% off repairs', 'priority 2-hour slots', 'water-heater flush'],
  },
  {
    tag: '03 · WHOLE HOUSE',
    price: '$34',
    items: ['4 visits', '20% off', 'same-day priority', 'drain camera yearly', 'parts warranty x2'],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    n: 'LOG 01',
    q: 'Do you charge extra after hours?',
    a: 'Emergency calls between 7pm and 7am carry a flat $89 dispatch fee, shown before we roll. No hourly night rates, no weekend multiplier.',
  },
  {
    n: 'LOG 02',
    q: 'Is the ballpark the real price?',
    a: 'The written quote we hand you on site is the price. It never goes above the top of the range you saw without you saying yes first.',
  },
  {
    n: 'LOG 03',
    q: 'Are your techs employees?',
    a: 'Yes — licensed, background-checked, in uniform, in our trucks. No subcontractors on emergency calls.',
  },
  {
    n: 'LOG 04',
    q: 'Do you do financing?',
    a: '0% for 12 months on installs over $1,500, approval in about 3 minutes on the tablet. No prepayment penalty.',
  },
  {
    n: 'LOG 05',
    q: "What if the fix doesn't hold?",
    a: 'We come back free within the warranty window — 1 year on repairs, 2 on installs. One number, no arguing.',
  },
  {
    n: 'LOG 06',
    q: 'Which brands do you install?',
    a: "Carrier, Lennox, Rheem, Bradford White, Navien. We size to your house, not to what's on sale.",
  },
];

export const FOOTER_COMPANY_LINKS = [
  { label: 'Emergency', href: '#triage' },
  { label: 'Pricing', href: '#ballpark' },
  { label: 'Service area', href: '#area' },
  { label: 'Pressure Plan', href: '#plan' },
  { label: 'About', href: '#proof' },
  { label: 'Reviews', href: '#voices' },
  { label: 'Contact', href: '#footer' },
];

export const FOOTER_LEGAL_LINKS = [
  { label: 'Privacy', href: '#footer' },
  { label: 'Terms', href: '#footer' },
  { label: 'License & insurance', href: '#footer' },
];
