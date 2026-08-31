export const site = {
  name: "Green Chillis",
  legalName: "Green Chillis by 1TWELVE GLOBAL CONSULTING SERVICES LLP",
  tagline: "Your market entry team for South Asia & Southeast Asia",
  supportCopy:
    "Green Chillis stands as a premier market entry firm driven by the vision to explore untapped territories — specializing in facilitating the entry and expansion of private, public and non-profit international educational institutions into the Indian and South Asian landscape, with comprehensive market entry support and in-country representation.",
  missionCopy:
    "Green Chillis is committed to guiding international educational institutions to success in the Indian and South Asian markets. Our mission focuses on delivering expert market entry strategies, tailored recruitment solutions, and effective branding campaigns — bridging educational goals with real-world outcomes.",
  primaryCta: { label: "Explore the Model", href: "#operating-model" },
  secondaryCta: {
    label: "Become a Partner",
    href: "mailto:director@greenchillis.com?subject=Hello Green Chillis!",
  },
  capabilityFlow: [
    "Strategy",
    "Market Entry",
    "Recruitment",
    "Admissions",
    "Marketing",
    "Enrolment",
  ],
  closeHeadline:
    "You don't need to build an international office. You need the capability of one.",
  closeSupport: "Market Entry. Recruitment. Operations. Growth.",
  closeCtas: [
    {
      label: "Start a Market Conversation",
      href: "mailto:director@greenchillis.com?subject=Market Conversation with Green Chillis",
    },
    {
      label: "Request a Market Assessment",
      href: "mailto:director@greenchillis.com?subject=Market Assessment Request",
    },
    {
      label: "Become a Partner",
      href: "mailto:director@greenchillis.com?subject=Hello Green Chillis!",
    },
  ],
  contactEmail: "director@greenchillis.com",
  hq: {
    label: "Bangalore HQ",
    lines: [
      "Green Chillis Directorate",
      "2nd Floor, 153, 9th Main Rd",
      "Jaya Nagar 1st Block, Jayanagar",
      "Bengaluru, Karnataka 560011",
      "India",
    ],
  },
} as const;

// Scene registry — single source of truth for numbering and navigation.
// Case Studies and Market Intelligence were removed per revision; remaining
// scenes are renumbered sequentially 01-10.
export const scenes = [
  {
    id: "hero",
    number: "01",
    label: "Opening / Hero",
    blurb: "What Green Chillis is, in one screen.",
  },
  {
    id: "problem",
    number: "02",
    label: "The Market Problem",
    blurb: "Why entering a new market alone is hard.",
  },
  {
    id: "operating-model",
    number: "03",
    label: "GC Operating Model",
    blurb: "The managed local operating layer, explained.",
  },
  {
    id: "capabilities",
    number: "04",
    label: "Capabilities",
    blurb: "What Green Chillis actually executes.",
  },
  {
    id: "build-vs-gc",
    number: "05",
    label: "Build vs Green Chillis",
    blurb: "Two ways to enter a market — and how we launch.",
  },
  {
    id: "clients",
    number: "06",
    label: "Clients",
    blurb: "Institutional experience across Europe and Asia.",
  },
  {
    id: "team",
    number: "07",
    label: "Team",
    blurb: "Who operates the model on the ground.",
  },
  {
    id: "close",
    number: "08",
    label: "Close / CTA",
    blurb: "What should happen next.",
  },
] as const;
