/* Example businesses and AI answers from Claude Design Files/Free Google Report.dc.html.
   Used by free-report-render.ts as the no-id demo and as fallbacks while a live
   report is still loading. Press/industry mention counts stay example-only.
   Live reports overlay the 3 Map Pack searches, weekly review bars, H2/alt, SSL, usability,
   directory ticks, and a 2×3 ChatGPT/Gemini matrix. Not used at build time. */

export type ExampleAuth = {
  bbb: boolean;
  chamber: boolean;
  apple: boolean;
  bing: boolean;
  yp: boolean;
  nextdoor: boolean;
  yelp: boolean;
  angi: boolean;
  homeadvisor: boolean;
  thumbtack: boolean;
  facebook: boolean;
  instagram: boolean;
  youtube: boolean;
  linkedin: boolean;
  press: number;
  industry: number;
};

export type ExampleUx = {
  phoneHeader: boolean;
  clickCall: boolean;
  ctaFold: boolean;
  form: boolean;
  reviewsHome: boolean;
  map: boolean;
};

export type ExampleBiz = {
  name: string;
  short: string;
  pack: number | null;
  packRanks?: (number | null)[];
  you: boolean;
  scores: { gbp: number; rev?: number; web: number; spd?: number; site?: number; ads: number; ai: number };
  rating: number;
  reviews: number;
  weeks: number[];
  years: number;
  cat: string;
  secondary: number;
  address: boolean;
  addrShort: string;
  desc: boolean;
  descUnknown?: boolean;
  description?: string;
  descKeyword?: boolean;
  descKeywordMatch?: 'yes' | 'partial' | 'no';
  /** Business name / primary category / meta description vs the keyword + variations. */
  nameFit?: { fit: 'yes' | 'partial' | 'no'; match?: string };
  categoryFit?: { fit: 'yes' | 'partial' | 'no'; match?: string };
  metaDescMatch?: { fit: 'yes' | 'partial' | 'no'; match?: string };
  descServices?: boolean;
  descLocations?: boolean;
  photos?: number;
  hours: boolean;
  /** true / google = Reserve on Google. external = Book button that leaves Google. */
  book: boolean | 'external' | 'google';
  phone: boolean;
  closes: string;
  url: string;
  site: string;
  title: string;
  titleKw: 'yes' | 'partial' | 'no';
  h1: string;
  h1Kw: boolean;
  titleQuality?: {
    length: number;
    lengthOk: boolean;
    hasKeyword: boolean;
    hasCity: boolean;
    cityUnknown?: boolean;
    cityLabel?: string;
    fit: 'yes' | 'partial' | 'no';
    keywordMatch?: { fit: 'yes' | 'partial' | 'no'; match?: string };
  };
  h1Quality?: {
    count: number;
    singleH1: boolean;
    length?: number;
    lengthOk?: boolean;
    hasKeyword: boolean;
    hasCity: boolean;
    cityUnknown?: boolean;
    cityLabel?: string;
    fit: 'yes' | 'partial' | 'no';
    keywordMatch?: { fit: 'yes' | 'partial' | 'no'; match?: string };
  };
  nap?: {
    name: 'yes' | 'partial' | 'no' | 'missing';
    phone: 'yes' | 'partial' | 'no' | 'missing';
    address: 'yes' | 'partial' | 'no' | 'missing';
    hours: 'yes' | 'partial' | 'no' | 'missing';
    siteHasHours: boolean;
    siteHasAddress: boolean;
    siteHasName?: boolean;
    hasCanonical: boolean;
    hasOgImage: boolean;
    hasLocalBusinessSchema: boolean;
    hasFaqSchema: boolean;
    hasAggregateRating: boolean;
    hasCommerceHints: boolean;
  };
  metaDesc: string | null;
  searchAtlas?: boolean;
  seoOverlay?: string;
  metaFromAtlas?: boolean;
  h2Kw: number;
  altKw: number;
  /** Homepage image alts with trade + city (ranked in the SEO board). */
  altBoth: number;
  altService: number;
  altCity: number;
  /** Homepage trade + city mention totals (ranked in the SEO board). */
  kwMentions: number;
  kwService: number;
  kwCity: number;
  schema: boolean;
  schemaTypes?: string[];
  sitemap: number;
  /** Approximate Google-indexed URLs (`site:` estimate). */
  indexedPages?: number;
  /** Indexed ÷ sitemap (optional; derived from indexedPages / sitemap when omitted). */
  indexedRatio?: number;
  servicePages: number;
  locationPages: number;
  psi: number;
  lcp: number;
  rd: number;
  ssl: boolean;
  hasLlmsTxt?: boolean;
  privacy: boolean;
  terms: boolean;
  lsa: number | null;
  searchAds: boolean;
  transparency: boolean;
  gpt: number | null;
  gem: number | null;
  cited: boolean;
  ux: ExampleUx;
  auth: ExampleAuth;
  grid: (number | null)[];
  photo: string;
};

const N_ = null;

export const EXAMPLE_BIZ: ExampleBiz[] = [
  {
    name: 'Small Jobs Electric, Inc.',
    short: 'Small Jobs Electric',
    pack: 1,
    packRanks: [1, 1, 2],
    you: false,
    scores: { gbp: 91, web: 83, ads: 55, ai: 12 },
    rating: 4.8,
    reviews: 2382,
    weeks: [9, 12, 11, 10, 9, 12, 10, 13, 8, 11, 10, 12],
    years: 15,
    cat: 'Electrician',
    secondary: 5,
    address: true,
    addrShort: 'Town ’N’ Country',
    desc: false,
    hours: true,
    book: true,
    phone: true,
    closes: 'Closes 6 PM',
    url: 'smalljobselectric.com',
    site: 'Small Jobs Electric',
    title: 'Home Electrical Repairs & Installations – Tampa Bay FL',
    titleKw: 'yes',
    titleQuality: { length: 54, lengthOk: true, hasKeyword: true, hasCity: true, fit: 'yes' },
    h1: 'Tampa Bay’s Trusted Electrical Contractor',
    h1Kw: true,
    h1Quality: { count: 1, singleH1: true, length: 42, lengthOk: true, hasKeyword: true, hasCity: true, fit: 'yes' },
    nap: {
      name: 'yes',
      phone: 'yes',
      address: 'yes',
      hours: 'missing',
      siteHasHours: false,
      siteHasAddress: true,
      siteHasName: true,
      hasCanonical: true,
      hasOgImage: true,
      hasLocalBusinessSchema: false,
      hasFaqSchema: false,
      hasAggregateRating: false,
      hasCommerceHints: false,
    },
    metaDesc:
      'Licensed Tampa Bay electrical contractor for repairs, panel upgrades, lighting & EV chargers. Same-day service. Call (813) 555-0142.',
    h2Kw: 4,
    altKw: 62,
    altBoth: 4,
    altService: 9,
    altCity: 6,
    kwMentions: 28,
    kwService: 18,
    kwCity: 10,
    schema: true,
    sitemap: 200,
    indexedPages: 148,
    indexedRatio: 0.74,
    servicePages: 6,
    locationPages: 0,
    psi: 57,
    lcp: 3452,
    rd: 2212,
    ssl: true,
    privacy: true,
    terms: false,
    lsa: null,
    searchAds: true,
    transparency: true,
    gpt: 2,
    gem: null,
    cited: false,
    ux: { phoneHeader: true, clickCall: true, ctaFold: true, form: true, reviewsHome: true, map: true },
    auth: {
      bbb: true,
      chamber: true,
      apple: true,
      bing: true,
      yp: true,
      nextdoor: true,
      yelp: true,
      angi: true,
      homeadvisor: true,
      thumbtack: false,
      facebook: true,
      instagram: true,
      youtube: true,
      linkedin: false,
      press: 6,
      industry: 4,
    },
    grid: [2, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 1, 1, 2, 4],
    photo: '/free-report/small-jobs.jpg',
  },
  {
    name: 'Mr. Electric of Tampa Bay',
    short: 'Mr. Electric',
    pack: 2,
    packRanks: [2, 3, 1],
    you: false,
    scores: { gbp: 87, web: 83, ads: 95, ai: 52 },
    rating: 4.9,
    reviews: 1099,
    weeks: [4, 6, 5, 5, 5, 6, 4, 7, 5, 6, 5, 4],
    years: 20,
    cat: 'Electrician',
    secondary: 4,
    address: true,
    addrShort: 'Carrollwood',
    desc: true,
    descKeyword: true,
    descServices: true,
    descLocations: true,
    hours: true,
    book: true,
    phone: true,
    closes: 'Open 24 hours',
    url: 'mrelectric.com/tampa-bay',
    site: 'Mr. Electric',
    title: 'Local Electricians in Tampa Bay | Mr. Electric',
    titleKw: 'yes',
    titleQuality: { length: 46, lengthOk: false, hasKeyword: true, hasCity: true, fit: 'partial' },
    h1: 'Your Tampa Bay Electricians',
    h1Kw: true,
    h1Quality: { count: 1, singleH1: true, length: 27, lengthOk: true, hasKeyword: true, hasCity: true, fit: 'yes' },
    nap: {
      name: 'yes',
      phone: 'yes',
      address: 'yes',
      hours: 'yes',
      siteHasHours: true,
      siteHasAddress: true,
      siteHasName: true,
      hasCanonical: true,
      hasOgImage: true,
      hasLocalBusinessSchema: true,
      hasFaqSchema: false,
      hasAggregateRating: false,
      hasCommerceHints: false,
    },
    metaDesc:
      'Mr. Electric of Tampa Bay provides licensed electricians for residential & commercial electrical repair, installation and upgrades. Call 24/7.',
    h2Kw: 6,
    altKw: 48,
    altBoth: 2,
    altService: 7,
    altCity: 3,
    kwMentions: 19,
    kwService: 14,
    kwCity: 5,
    schema: true,
    sitemap: 200,
    indexedPages: 176,
    indexedRatio: 0.88,
    servicePages: 0,
    locationPages: 6,
    psi: 30,
    lcp: 1798,
    rd: 6245,
    ssl: true,
    privacy: true,
    terms: true,
    lsa: 1,
    searchAds: true,
    transparency: true,
    gpt: 1,
    gem: 2,
    cited: false,
    ux: { phoneHeader: true, clickCall: true, ctaFold: true, form: true, reviewsHome: true, map: false },
    auth: {
      bbb: true,
      chamber: true,
      apple: true,
      bing: true,
      yp: true,
      nextdoor: true,
      yelp: true,
      angi: true,
      homeadvisor: true,
      thumbtack: true,
      facebook: true,
      instagram: true,
      youtube: true,
      linkedin: true,
      press: 12,
      industry: 9,
    },
    grid: [3, 2, 2, 2, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 4, 3, 2, 2, 3, 5, 4, 3, 3, 5, 6],
    photo: '/free-report/mr-electric.jpg',
  },
  {
    name: 'Brandon Electric',
    short: 'Brandon Electric',
    pack: 3,
    packRanks: [3, 2, 3],
    you: false,
    scores: { gbp: 81, web: 97, ads: 62, ai: 84 },
    rating: 4.8,
    reviews: 1480,
    weeks: [7, 8, 8, 7, 9, 6, 8, 7, 9, 8, 7, 8],
    years: 30,
    cat: 'Electrician',
    secondary: 6,
    address: true,
    addrShort: 'Brandon',
    desc: true,
    descKeyword: true,
    descServices: true,
    descLocations: true,
    hours: true,
    book: true,
    phone: true,
    closes: 'Closes 5 PM',
    url: 'brandonelectricinc.com',
    site: 'Brandon Electric',
    title: 'Tampa Electricians | Residential & Commercial | Brandon Electric',
    titleKw: 'yes',
    titleQuality: { length: 64, lengthOk: true, hasKeyword: true, hasCity: true, fit: 'yes' },
    h1: 'Tampa’s Electricians Since 1993',
    h1Kw: true,
    h1Quality: { count: 1, singleH1: true, length: 31, lengthOk: true, hasKeyword: true, hasCity: true, fit: 'yes' },
    nap: {
      name: 'partial',
      phone: 'yes',
      address: 'yes',
      hours: 'partial',
      siteHasHours: true,
      siteHasAddress: true,
      siteHasName: true,
      hasCanonical: true,
      hasOgImage: true,
      hasLocalBusinessSchema: true,
      hasFaqSchema: false,
      hasAggregateRating: false,
      hasCommerceHints: true,
    },
    metaDesc:
      'Brandon Electric: Tampa electricians since 1993. Residential & commercial wiring, panel upgrades, generators. Free estimates.',
    h2Kw: 5,
    altKw: 71,
    altBoth: 6,
    altService: 11,
    altCity: 8,
    kwMentions: 41,
    kwService: 26,
    kwCity: 15,
    schema: true,
    sitemap: 200,
    indexedPages: 192,
    indexedRatio: 0.96,
    servicePages: 6,
    locationPages: 0,
    psi: 70,
    lcp: 7502,
    rd: 2283,
    ssl: true,
    privacy: true,
    terms: true,
    lsa: 2,
    searchAds: false,
    transparency: true,
    gpt: 3,
    gem: 1,
    cited: true,
    ux: { phoneHeader: true, clickCall: true, ctaFold: true, form: true, reviewsHome: true, map: true },
    auth: {
      bbb: true,
      chamber: true,
      apple: true,
      bing: true,
      yp: true,
      nextdoor: false,
      yelp: true,
      angi: true,
      homeadvisor: false,
      thumbtack: false,
      facebook: true,
      instagram: true,
      youtube: false,
      linkedin: true,
      press: 3,
      industry: 5,
    },
    grid: [5, 4, 3, 3, 3, 4, 3, 3, 3, 3, 4, 3, 3, 3, 3, 6, 4, 3, 3, 3, 7, 5, 4, 3, 3],
    photo: '/free-report/brandon-electric.jpg',
  },
  {
    name: 'Bayshore Home Services',
    short: 'Bayshore Home Services',
    pack: 4,
    packRanks: [4, 7, null],
    you: true,
    scores: { gbp: 52, web: 67, ads: 10, ai: 12 },
    rating: 5.0,
    reviews: 132,
    weeks: [1, 0, 0, 0, 0, 1, 0, 0, 2, 0, 0, 0],
    years: 7,
    cat: 'Electrician',
    secondary: 1,
    address: false,
    addrShort: 'Hidden',
    desc: false,
    hours: true,
    book: false,
    phone: true,
    closes: 'Closes 5 PM',
    url: 'bayshorehomeservices.com',
    site: 'Bayshore Home Services',
    title: 'Bayshore Home Services',
    titleKw: 'no',
    titleQuality: { length: 22, lengthOk: false, hasKeyword: false, hasCity: false, fit: 'no' },
    h1: 'Welcome to Our Website',
    h1Kw: false,
    h1Quality: { count: 1, singleH1: true, length: 22, lengthOk: true, hasKeyword: false, hasCity: false, fit: 'no' },
    nap: {
      name: 'missing',
      phone: 'missing',
      address: 'missing',
      hours: 'missing',
      siteHasHours: false,
      siteHasAddress: false,
      siteHasName: false,
      hasCanonical: false,
      hasOgImage: false,
      hasLocalBusinessSchema: false,
      hasFaqSchema: false,
      hasAggregateRating: false,
      hasCommerceHints: false,
    },
    metaDesc: null,
    h2Kw: 0,
    altKw: 0,
    altBoth: 0,
    altService: 0,
    altCity: 0,
    kwMentions: 0,
    kwService: 0,
    kwCity: 0,
    schema: false,
    sitemap: 81,
    indexedPages: 28,
    indexedRatio: 0.35,
    servicePages: 2,
    locationPages: 1,
    psi: 98,
    lcp: 2330,
    rd: 120,
    ssl: true,
    privacy: false,
    terms: false,
    lsa: null,
    searchAds: false,
    transparency: false,
    gpt: null,
    gem: null,
    cited: false,
    ux: { phoneHeader: false, clickCall: false, ctaFold: false, form: true, reviewsHome: false, map: false },
    auth: {
      bbb: false,
      chamber: false,
      apple: false,
      bing: false,
      yp: true,
      nextdoor: false,
      yelp: true,
      angi: false,
      homeadvisor: false,
      thumbtack: true,
      facebook: true,
      instagram: false,
      youtube: false,
      linkedin: false,
      press: 0,
      industry: 0,
    },
    grid: [N_, N_, N_, N_, N_, N_, 9, 8, 9, N_, N_, 7, 4, 6, N_, N_, 9, 7, 8, N_, N_, N_, N_, N_, N_],
    photo: '/free-report/bayshore.jpg',
  },
];

export const EXAMPLE_META = {
  keyword: 'electrician',
  kwPlural: 'electricians',
  city: 'Tampa, FL',
  generated: 'Oct 21, 2026',
};

/** The three phones on the example Map Pack section (matches the redesign). */
export const EXAMPLE_PACK_SEARCHES = [
  {
    kind: 'near-me' as const,
    query: 'electrician near me',
    results: [
      { name: 'Small Jobs Electric, Inc.', position: 1, rating: 4.8, reviewCount: 2382, yearsInBusiness: 15 },
      { name: 'Mr. Electric of Tampa Bay', position: 2, rating: 4.9, reviewCount: 1099, yearsInBusiness: 20 },
      { name: 'Brandon Electric', position: 3, rating: 4.8, reviewCount: 1480, yearsInBusiness: 30 },
      { name: 'Bayshore Home Services', position: 4, rating: 5.0, reviewCount: 132 },
    ],
  },
  {
    kind: 'city' as const,
    query: 'electrician tampa fl',
    results: [
      { name: 'Small Jobs Electric, Inc.', position: 1, rating: 4.8, reviewCount: 2382 },
      { name: 'Brandon Electric', position: 2, rating: 4.8, reviewCount: 1480 },
      { name: 'Mr. Electric of Tampa Bay', position: 3, rating: 4.9, reviewCount: 1099 },
      { name: 'Bayshore Home Services', position: 7, rating: 5.0, reviewCount: 132 },
    ],
  },
  {
    kind: 'emergency' as const,
    query: 'emergency electrician tampa',
    results: [
      { name: 'Mr. Electric of Tampa Bay', position: 1, rating: 4.9, reviewCount: 1099 },
      { name: 'Small Jobs Electric, Inc.', position: 2, rating: 4.8, reviewCount: 2382 },
      { name: 'Brandon Electric', position: 3, rating: 4.8, reviewCount: 1480 },
    ],
  },
];

export const EXAMPLE_AI_QUESTIONS = [
  'best electrician in Tampa, FL',
  'electrician near me in Tampa for a panel upgrade',
  'who do I call for an emergency electrician in Tampa?',
];

export const EXAMPLE_AI_PLATFORMS = [
  { id: 'gpt', name: 'ChatGPT', logo: 'GPT', bg: '#10a37f', cites: false as const },
  { id: 'gem', name: 'Gemini', logo: 'G', bg: '#4285f4', cites: 'B' as const },
];

/** S/M/B = pack #1/#2/#3, Y = subject. Example shortlist order per question × platform. */
export const EXAMPLE_AI_MATRIX: string[][][] = [
  [['M', 'S', 'B'], ['B', 'M']],
  [['M', 'B'], ['B', 'M', 'S']],
  [['M', 'S'], ['M', 'B']],
];

export const EXAMPLE_BLURB: Record<string, string> = {
  'Small Jobs Electric, Inc.':
    'praised for fast residential repairs and transparent pricing, with thousands of 4.8-star reviews.',
  'Mr. Electric of Tampa Bay':
    'licensed, available 24/7, and consistently rated 4.9 stars for residential and commercial work.',
  'Brandon Electric':
    'family-owned since 1993, known for panel upgrades and generator installs across Tampa.',
};

/* Free Growth Audit calendar (same widget as /growth-audit step 4). */
export const BOOKING_URL = 'https://api.leadconnectorhq.com/widget/booking/RxERi6yLg9QORxQ2w9WA';
