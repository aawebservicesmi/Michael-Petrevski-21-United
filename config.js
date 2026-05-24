// ============================================================
// BUSINESS CONFIG — MICHAEL PETREVSKI, 21 UNITED
// ============================================================

const CONFIG = {
  // ----------------------------------------------------------
  // THEME
  // ----------------------------------------------------------
  theme: "professional",

  // ----------------------------------------------------------
  // BUSINESS BASICS
  // ----------------------------------------------------------
  business: {
    name: "Michael Petrevski, 21 United",
    shortName: "Petrevski",
    tagline: "Your Trusted Real Estate Agent",
    description:
      "Michael Petrevski provides personalized real estate services in Troy, Michigan, offering expert guidance for buying, selling, and valuing residential and commercial properties.",
    type: "real_estate",
    founded: "",
  },

  // ----------------------------------------------------------
  // COLORS & FONTS
  // ----------------------------------------------------------
  branding: {
    primaryColor: "#0d1b2a", // deep navy
    secondaryColor: "#1b263b", // lighter navy
    accentColor: "#e0a96d", // gold accent
    textDark: "#1f2937",
    textLight: "#f9fafb",
    bgLight: "#e8e8e8",
    fontHeading: "Montserrat",
    fontBody: "Open Sans",
  },

  // ----------------------------------------------------------
  // CONTACT INFO
  // ----------------------------------------------------------
  contact: {
    phone: "",
    phoneRaw: "",
    email: "",
    address: {
      street: "700 E Big Beaver Rd",
      city: "Troy",
      state: "MI",
      zip: "48083",
    },
    website: "",
    mapsEmbed: "",
  },

  // ----------------------------------------------------------
  // HOURS
  // ----------------------------------------------------------
  hours: [
    { days: "Monday – Friday", time: "9:00 AM – 6:00 PM" },
    { days: "Saturday", time: "Closed" },
    { days: "Sunday", time: "Closed" },
  ],

  // ----------------------------------------------------------
  // ASSETS
  // ----------------------------------------------------------
  assets: { heroVideo: "" },

  // ----------------------------------------------------------
  // PRELOADER
  // ----------------------------------------------------------
  preloader: {
    text: "Preparing your real estate journey...",
    logoText: "Petrevski",
  },

  // ----------------------------------------------------------
  // NAVIGATION
  // ----------------------------------------------------------
  navigation: [
    { label: "Home", href: "#home", isAnchor: true },
    { label: "Listings", href: "#services", isAnchor: true },
    { label: "About", href: "#story", isAnchor: true },
    { label: "Contact", href: "#contact", isAnchor: true },
  ],

  // ----------------------------------------------------------
  // HERO SECTION
  // ----------------------------------------------------------
  hero: {
    taglineWords: ["Expert", "Local", "Real", "Estate"],
    title: "Michael Petrevski, 21 United",
    titleEmoji: "🏡",
    description:
      "Professional real estate services for buying, selling, and valuing properties in Troy, Michigan. Personalized market insights and dedicated support.",
    stats: [
      { number: 0, label: "Properties Closed" },
      { number: 0, label: "Happy Clients" },
    ],
    primaryBtn: { label: "View Listings", href: "#services" },
    secondaryBtn: { label: "Contact Me", href: "#contact" },
    scrollText: "Scroll to learn more",
  },

  // ----------------------------------------------------------
  // FEATURED SERVICES
  // ----------------------------------------------------------
  featured: {
    enabled: true,
    subtitle: "Our Services",
    heading: "Comprehensive Real Estate Solutions",
    description:
      "From residential home purchases to commercial lease negotiations, we guide you through every step of the real estate journey.",
    ctaLabel: "Get Started →",
    ctaHref: "#contact",
    items: [
      {
        name: "Home Buying",
        description: "Find and purchase your dream home.",
        badge: "",
      },
      {
        name: "Commercial Leasing",
        description: "Secure prime office and retail spaces.",
        badge: "",
      },
      {
        name: "Property Management",
        description: "Full‑service management for landlords.",
        badge: "",
      },
    ],
  },

  // ----------------------------------------------------------
  // EXPERIENCE / PROCESS SECTION
  // ----------------------------------------------------------
  experience: {
    enabled: true,
    subtitle: "Our Process",
    heading: "Market Analysis, Negotiation, Closing",
    badgeNumber: "01",
    badgeText: "Your Partner",
    imageAlt: "Agent reviewing property with client",
    features: [
      {
        icon: "🔎",
        title: "Market Analysis",
        description: "Accurate data to price properties effectively.",
      },
      {
        icon: "🤝",
        title: "Negotiation",
        description: "Skilled negotiation to secure the best terms.",
      },
      {
        icon: "📑",
        title: "Closing Support",
        description: "Guidance through the final steps to ownership.",
      },
    ],
  },

  // ----------------------------------------------------------
  // STORY / ABOUT SECTION
  // ----------------------------------------------------------
  story: {
    enabled: true,
    subtitle: "Our Story",
    heading: "Local Expertise, Personal Touch",
    paragraphs: [
      "Michael Petrevski has built a reputation for personalized service and deep market knowledge in Troy and the surrounding Oakland County area.",
      "His commitment to client satisfaction and transparent communication makes him a trusted partner for all real estate needs.",
    ],
    quote: "'Your home is our priority – we help you find the perfect place.'",
    quoteTranslation:
      "We treat every transaction with care and professionalism.",
    pullQuote: "Turning dreams into addresses.",
    pullQuoteAuthor: "Michael Petrevski",
    ctaLabel: "Contact Us",
    ctaHref: "#contact",
  },

  // ----------------------------------------------------------
  // OFFERINGS / CTA CARDS
  // ----------------------------------------------------------
  offerings: {
    enabled: true,
    subtitle: "What We Offer",
    heading: "Buy, Sell, Consult",
    cards: [
      {
        emoji: "🏡",
        title: "Home Buying",
        body: "Personalized search and purchase assistance.",
        ctaLabel: "Start Buying →",
        ctaHref: "#contact",
      },
      {
        emoji: "💼",
        title: "Commercial Leasing",
        body: "Find ideal commercial spaces for your business.",
        ctaLabel: "Explore Leasing →",
        ctaHref: "#contact",
      },
      {
        emoji: "🔧",
        title: "Property Management",
        body: "Comprehensive management services for landlords.",
        ctaLabel: "Learn More →",
        ctaHref: "#contact",
      },
    ],
  },

  // ----------------------------------------------------------
  // PRESS QUOTE
  // ----------------------------------------------------------
  pressQuote: {
    enabled: true,
    quote:
      "'Michael Petrevski helped us navigate the home buying process with confidence and ease.'",
    author: "Satisfied Client",
    source: "",
  },

  // ----------------------------------------------------------
  // SPECIALS
  // ----------------------------------------------------------
  specials: {
    enabled: false,
    items: [],
  },

  // ----------------------------------------------------------
  // FOOTER
  // ----------------------------------------------------------
  footer: {
    enabled: true,
    copyright: "© 2024 Michael Petrevski, 21 United",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
};
