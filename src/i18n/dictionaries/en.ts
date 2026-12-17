export type TrustBarVisual =
  | { type: 'rows'; items: string[] }
  | { type: 'chips'; items: string[]; from: string; to: string }
  | { type: 'doc'; tags: string[] }
  | { type: 'chat'; labels: [string, string] }
  | { type: 'flow'; steps: string[]; note: string };

export type TrustBarPanel = {
  title: string;
  desc: string;
  visual: TrustBarVisual;
};

export type TrustBarAudienceCopy = {
  eyebrow: string;
  headingLead: string;
  headingAccent: string;
  intro: string;
  panels: TrustBarPanel[];
  footerLead: string;
  footerText: string;
  cta: string;
};

export type TrustBarCopy = {
  buyer: TrustBarAudienceCopy;
  provider: TrustBarAudienceCopy;
};

export const en = {
  nav: {
    home: "Home",
    solutions: "Solutions",
    solutions_desc: "Two clear paths for companies seeking training and training providers",
    solutions_overview: "How matching works",
    solutions_overview_desc: "Diagnose, search, evaluate, and connect",
    provider_opt: "I'm a training provider",
    provider_opt_desc: "Meet companies with active corporate training needs",
    enterprise_opt: "I'm looking for training",
    enterprise_opt_desc: "Find training providers suited to your organisation",
    enterprise_track: "For companies seeking training",
    provider_track: "For training providers",
    about: "About",
    about_desc: "Our role, regional focus, and matching process",
    who_we_are: "Who we are",
    who_we_are_desc: "Structured corporate training matchmaking across the GCC",
    for_providers: "For providers",
    find_training: "I'm looking for training",
    contact: "Contact",
    contact_desc: "Speak with the PontLook matchmaking team",
    lets_talk: "Let's talk",
    faq: "FAQ",
    search: "Search...",
    get_matched: "Request matches",
    resources: "Resources",
    resources_desc: "Guides, podcasts, templates, and corporate training events",
    blog: "Blog",
    blog_desc: "Practical guides on corporate training and workforce development",
    podcasts: "Podcasts",
    podcasts_desc: "Conversations with regional L&D and talent leaders",
    downloads: "Downloads",
    downloads_desc: "Templates, guides, workbooks and toolkits",
    events: "Events",
    events_desc: "Upcoming webinars, roundtables, and workshops",
    switch_lang: "العربية"
  },
  hero: {
    eyebrow: "CORPORATE TRAINING MATCHMAKING · GCC",
    headline: "Connecting companies that need training with the providers who can deliver it",
    subtitle:
      "PontLook is a corporate training matchmaking agency. We clarify training requirements, search for suitable providers, evaluate fit and arrange introductions. Free for companies; providers pay only after a deal closes.",
    btn_provider: "Join the Provider Network",
    btn_buyer: "Find a Training Partner",
    badges: {
      verified_deciders: { value: "KSA & UAE", label: "Primary markets" },
      zero_retainer: { value: "Zero", label: "Upfront or monthly fees" },
      match_rate: { value: "Curated", label: "Provider shortlists" },
      markets_covered: { value: "GCC", label: "Regional coverage" }
    }
  },
  trust_bar: {
    needs: {
      title: "Requirements diagnosed first",
      desc: "We clarify the training objective, audience, format, location and timeline before any provider is suggested."
    },
    access: {
      title: "Introductions to relevant people",
      desc: "We arrange introductions between companies and providers so both sides can discuss the requirement directly."
    },
    insights: {
      title: "Practical L&D resources",
      desc: "Checklists, templates and planning resources in our knowledge hub."
    },
    gcc: {
      title: "Corporate training focus",
      desc: "We support companies and training providers with corporate training requirements."
    }
  },
  trustBar: {
    buyer: {
      eyebrow: "Why companies trust the matching process",
      headingLead: "A structured process before you speak with",
      headingAccent: "a provider.",
      intro:
        "A structured process, so your first conversation starts with providers that fit your brief.",
      panels: [
        {
          title: "Provider information.",
          desc: "We gather the business and delivery information providers share.",
          visual: {
            type: "rows",
            items: [
              "Business profile",
              "Services offered",
              "Trainer backgrounds",
              "Delivery capacity"
            ]
          }
        },
        {
          title: "Accreditation context.",
          desc: "We ask about accreditation claims relevant to your brief.",
          visual: {
            type: "chips",
            items: ["Registration", "Accreditation", "Trainer credentials", "Delivery capacity"],
            from: "Shared",
            to: "Clarified"
          }
        },
        {
          title: "Trainer background.",
          desc: "Providers share trainer qualifications and experience.",
          visual: { type: "doc", tags: ["Qualifications", "Experience"] }
        },
        {
          title: "Direct engagement.",
          desc: "You speak directly with providers, who propose and deliver the training.",
          visual: { type: "chat", labels: ["Your brief", "Provider proposal"] }
        }
      ],
      footerLead: "Reviewed, not endorsed.",
      footerText: "The final decision is always yours.",
      cta: "Find a Training Partner"
    },
    provider: {
      eyebrow: "Why providers trust the matching process",
      headingLead: "A clear need before you",
      headingAccent: "take a call.",
      intro: "Introductions start from a defined requirement, not a cold enquiry.",
      panels: [
        {
          title: "Defined requirements.",
          desc: "Companies share the objective, audience, format, location and timeline.",
          visual: {
            type: "rows",
            items: ["Objective", "Audience", "Format", "Location and timeline"]
          }
        },
        {
          title: "Relevant matching.",
          desc: "You are introduced to needs that align with your expertise.",
          visual: {
            type: "chips",
            items: ["Leadership", "Compliance", "Onboarding", "Digital skills"],
            from: "Open",
            to: "Fits"
          }
        },
        {
          title: "Direct conversations.",
          desc: "You speak directly with the company and present your own proposal.",
          visual: { type: "chat", labels: ["Company brief", "Your proposal"] }
        },
        {
          title: "Pay after close.",
          desc: "The fee applies only after a deal is closed.",
          visual: {
            type: "flow",
            steps: ["Introduction", "Proposal", "Deal closed", "Fee"],
            note: "No upfront or monthly fees"
          }
        }
      ],
      footerLead: "Defined needs, direct access.",
      footerText: "You pay only after a deal is closed.",
      cta: "Join as a Provider"
    }
  } satisfies TrustBarCopy,
  problem: {
    eyebrow: "The problem",
    headingLead: "Finding the Right Training Provider Shouldn’t Be",
    headingAccent: "Complicated",
    heading: "Finding the Right Training Provider Shouldn’t Be Complicated",
    subheading:
      "Too many options. Proposals that look alike. Credentials that are hard to check. Choosing a provider takes time.",
    pontlook: {
      eyebrow: "WITH PONTLOOK",
      title: "A short list, reviewed against your brief.",
      desc: "We clarify your need, check what can be checked, and introduce suitable providers. Free for companies.",
      cta: "Training Provider",
      howItWorks: "How it works",
      stages: ["Open search", "Side-by-side comparison", "Checking credentials", "PontLook shortlist"],
      visualLabel:
        "A field of many similar training provider cards that scatter, become hard to compare, show unchecked credentials, and finally narrow to a short reviewed list."
    },
    items: [
      {
        title: "Too many options.",
        desc: "Hard to know who is relevant."
      },
      {
        title: "Proposals that are hard to compare.",
        desc: "Formats, claims and pricing differ."
      },
      {
        title: "Credentials that are hard to check.",
        desc: "Verification takes time."
      }
    ]
  },
  solution: {
    eyebrow: "How PontLook helps",
    headingLead: "How PontLook helps your company",
    headingAccent: "",
    subheading:
      "PontLook is a matchmaking agency. We clarify your training need, then find, evaluate and introduce suitable providers.",
    comparison: {
      searchingAlone: "Searching alone",
      withPontLook: "With PontLook",
      searchingCaption: "Many tabs. Unclear fit.",
      pontlookCaption: "One brief. Relevant introductions.",
      briefTitle: "Your brief",
      briefFields: ["Objective", "Audience", "Format", "Location", "Timeline"],
      defined: "Defined",
      curated: "Curated introductions",
      reviewed: "Reviewed",
      sliderLabel: "Drag to compare searching alone with using PontLook"
    },
    items: [
      {
        title: "A clearer brief.",
        desc: "We clarify the objective, audience, format, location and timeline before any search begins."
      },
      {
        title: "Less time searching.",
        desc: "We run the provider search and review the options, so your team does not have to."
      },
      {
        title: "Relevant introductions.",
        desc: "Providers are introduced only after their fit has been reviewed against your brief."
      },
      {
        title: "No cost to you.",
        desc: "The matching service is free for companies. You contract and pay the provider directly."
      }
    ],
    footerNote: "Reviewed, not endorsed. The final decision is always yours.",
    cta: "Looking for Training"
  },
  process: {
    heading: "How matching works",
    steps: [
      {
        title: "Understand.",
        desc: "We clarify your training need."
      },
      {
        title: "Search.",
        desc: "We identify providers that may suit your requirement."
      },
      {
        title: "Evaluate.",
        desc: "We assess those providers against your brief."
      },
      {
        title: "Connect.",
        desc: "We introduce you to suitable providers."
      }
    ]
  },
  verification: {
    eyebrow: "Review before introduction",
    heading: "What we consider before an introduction",
    subheading: "Before introducing a provider, we consider:",
    items: [
      { title: "Background and offering.", desc: "What the provider does and who it serves." },
      { title: "Accreditation context.", desc: "Accreditation information shared by the provider is considered." },
      { title: "Trainer background.", desc: "Qualifications and experience shared by the provider are reviewed." },
      { title: "Fit with your brief.", desc: "Relevance to your objective, audience, format and location." }
    ],
    cardAriaLabel: "A provider profile being reviewed against four checks, each one ticked off, ending in a Reviewed stamp.",
    underReview: "Under review",
    reviewed: "Reviewed",
    pending: "Pending",
    illustrative: "Illustrative provider profile",
    replay: "Replay review",
    closingNote: "The final decision is yours.",
    decisionNotNow: "Not now",
    decisionRequest: "Request introduction",
    noteNotNow: "No problem. Nothing happens until you decide.",
    noteRequest: "We arrange the introduction. Contracting stays between you and the provider."
  },
  twoSided: {
    buyerHeading: "For companies looking for training",
    buyerBody:
      "Share your requirement and we will help you evaluate suitable providers. Free for your organisation. Submit a training request.",
    buyerCta: "Find a Training Partner",
    providerHeading: "For training providers",
    providerBody:
      "Meet potential corporate clients whose training needs align with your expertise.",
    providerCta: "Join as a Provider"
  },
  how_it_works: {
    eyebrow: "HOW MATCHING WORKS",
    title: "From training need to the right provider in four clear steps",
    subtitle:
      "A structured matching service: we diagnose the need, search for suitable providers, evaluate fit, and facilitate introductions.",
    step1: {
      badge: "STEP 01 · UNDERSTAND",
      title: "Understand the Need",
      subtitle:
        "Tell us the training objective, audience, format, location, timeline, and who is involved in the decision."
    },
    step2: {
      badge: "STEP 02 · SEARCH",
      title: "Search & Shortlist",
      subtitle:
        "We search our network and shortlist training providers with relevant accreditation and corporate delivery experience."
    },
    step3: {
      badge: "STEP 03 · EVALUATE",
      title: "Evaluate Fit",
      subtitle:
        "We assess sector experience, trainer credentials, delivery capacity, and alignment with your requirement."
    },
    step4: {
      badge: "STEP 04 · CONNECT",
      title: "Connect & Contract Directly",
      subtitle:
        "We arrange warm introductions. You contract and pay the chosen provider directly for training delivery."
    }
  },
  why_different: {
    eyebrow: "A CLEARER WAY TO MATCH",
    title: "A structured matching service, not another vendor directory.",
    subtitle:
      "PontLook diagnoses training requirements, searches for suitable providers, evaluates fit, and facilitates introductions. We do not deliver training courses ourselves.",
    cards: {
      diagnose: {
        title: "Understand the real requirement",
        text: "We clarify whether the need is leadership development, technical upskilling, compliance, or another priority before any provider is introduced.",
        cta: "See how matching works",
        mockupHeader: "Requirement Diagnosis",
        mockupSubheader: "Corporate training brief",
        tag1: "# Objectives & audience",
        tag2: "Delivery preferences"
      },
      match: {
        title: "Shortlists built around fit",
        text: "We search for training providers with relevant accreditation, sector experience, and the capacity to deliver to your cohort.",
        cta: "Find a training partner",
        mockupHeader: "Provider Fit Checklist",
        check1: "Relevant accreditation",
        check2: "Corporate delivery track record",
        check3: "Aligned with scope and timeline"
      },
      access: {
        title: "Relevant introductions",
        angle: "Talk to the people who influence the training decision.",
        text: "Training providers meet companies with active training needs through a structured introduction, not a mass blast.",
        cta: "Join the provider network",
        clientTag: "Company seeking training",
        role: "HR or L&D decision-maker",
        statusBadge: "Need reviewed"
      },
      ready: {
        title: "Clear next steps",
        text: "Both sides know what happens next: scope review, curated introductions, direct proposals, and a direct commercial relationship.",
        cta: "See the provider process",
        mockupHeader: "Matching Readiness",
        needLabel: "Training need",
        needVal: "Leadership development programme",
        budgetLabel: "Scope",
        budgetVal: "Audience, format, and timeline confirmed",
        fitLabel: "Next step",
        fitVal: "Curated provider introductions"
      },
      hub: {
        title: "Free regional L&D resources",
        text: "Practical guides, workforce benchmarks, and corporate training planning templates, free in our knowledge hub.",
        cta: "Browse free resources",
        mockupHeader: "Latest L&D Resources",
        item1Title: "GCC Workforce Skill Gaps Report",
        item1Badge: "New Guide",
        item2Title: "A Practical Guide to Corporate Training ROI",
        item2Badge: "Free Resource"
      }
    }
  },
  experience_cards: {
    title: "Start with useful insight. Then meet the right partner.",
    subtitle:
      "Explore free guides and practical frameworks in our knowledge hub. When you are ready, PontLook can diagnose your training requirement and introduce suitable providers.",
    btn_blog: "Explore the Blog & Resources",
    btn_match: "Request Training Matches",
    cards: {
      provider: {
        badgePersona: "For Training Providers",
        badgeOption: "Option 1",
        title: "Meet companies with real training needs",
        subtitle:
          "Join a structured network and receive relevant corporate opportunities without cold prospecting.",
        previewHeader: "PROVIDER NETWORK · QUALIFIED OPPORTUNITIES",
        metricLabel: "Opportunity quality",
        metricValue: "Reviewed",
        metricWidth: "w-full",
        checklist: [
          "Qualified opportunities: topic, audience, format, location, and decision-maker involvement",
          "Relevant introductions: not mass blasts",
          "Direct commercial relationship: contract and invoice the company directly"
        ],
        cta: "Join the Provider Network",
        href: "/for-providers"
      },
      enterprise: {
        badgePersona: "For Companies",
        badgeOption: "Option 2",
        title: "Find training providers suited to your needs",
        subtitle:
          "Tell us your training requirement and we will diagnose it, search for suitable providers, and arrange curated introductions.",
        previewHeader: "COMPANY MATCHING · TRAINING REQUIREMENT",
        metricLabel: "Matching service",
        metricValue: "Free",
        metricWidth: "w-full",
        checklist: [
          "Requirement diagnosis: objectives, audience, format, and timeline",
          "Vetted provider evaluation: accreditation and delivery capacity",
          "Curated introductions and direct proposals"
        ],
        cta: "Find a Training Partner",
        href: "/find-training/request"
      },
      hub: {
        badgePersona: "Knowledge & Research",
        badgeOption: "Option 3",
        title: "Explore practical L&D insights and guides",
        subtitle:
          "Free frameworks, workforce reports, and practical guides on regional talent and training trends.",
        previewHeader: "KNOWLEDGE HUB · LATEST RESOURCES",
        metricLabel: "Access",
        metricValue: "Free",
        metricWidth: "w-full",
        checklist: [
          "Workforce benchmarks: GCC skill shortage and talent reports",
          "Planning frameworks: step-by-step L&D templates",
          "Best practices: practical case studies on corporate training"
        ],
        cta: "Explore the Blog & Resources",
        href: "/resources"
      },
      consultation: {
        badgePersona: "Personal Guidance",
        badgeOption: "Option 4",
        title: "Need guidance? Speak with our team",
        subtitle:
          "Have a unique requirement or want to understand how PontLook works for your organisation? We are here to help.",
        previewHeader: "DIRECT GUIDANCE · CONVERSATION",
        metricLabel: "Response",
        metricValue: "Email or WhatsApp",
        metricWidth: "w-full",
        checklist: [
          "1-on-1 conversation: discuss your training objectives",
          "Process walkthrough: see how matching works",
          "No obligation: clear recommendations on next steps"
        ],
        cta: "Contact Our Team",
        href: "/contact"
      }
    }
  },
  stats: {
    caption: "How the matching service is structured",
    companies: { value: "KSA", suffix: "", label: "Primary market" },
    meetings: { value: "UAE", suffix: "", label: "Primary market" },
    turnaround: { value: "GCC", suffix: "", label: "Wider coverage reviewed" },
    markets: { value: "4", suffix: " Steps", label: "Diagnose, search, evaluate, connect" }
  },
  provider_teaser: {
    badge: "For training providers",
    headline: "A clearer route to companies with active training needs",
    subtitle:
      "PontLook reviews each corporate training requirement before making an introduction. You see the topic, audience, format, location, and decision-maker involvement before you engage.",
    btn: "Explore the partnership",
    tiers: {
      hot: { name: "Ready", desc: "Requirement reviewed and decision-maker engaged." },
      warm: { name: "Developing", desc: "Confirmed need; scope or timeline still being clarified." },
      qualified: { name: "Early", desc: "Genuine training need identified earlier in the process." }
    },
    score: "Stage"
  },
  final_cta: {
    badge: "Corporate training matchmaking",
    card_title: "Ready to discuss your training objectives?",
    card_subtitle:
      "Speak with the PontLook team to explore provider matching for your organisation or discuss joining the provider network.",
    btn_call: "Book a conversation",
    title: "A structured way to connect training needs with suitable providers.",
    subtitle:
      "Whether you are a company seeking training or a provider looking for relevant opportunities, start with a short conversation.",
    btn_provider: "Join the Provider Network",
    btn_buyer: "Find Corporate Training"
  },
  forProviders: {
    badge: "For training providers",
    headline: "Spend Less Time Prospecting. Meet Companies With Real Training Needs.",
    subtitle:
      "PontLook helps training firms reach companies seeking training without cold prospecting or low-yield tender portals. No upfront fees, no monthly retainers, and no charges for introductions - you pay only after a deal is closed.",
    applyBtn: "Apply to the Provider Network",
    form: {
      title: "Provider network application",
      subtitle:
        "Tell us about your firm. If there is a fit, our team will review your profile and follow up by email or WhatsApp.",
      companyName: "Company name",
      companyNamePlaceholder: "Acme Training Group",
      website: "Website",
      websitePlaceholder: "https://…",
      fullName: "Your name",
      fullNamePlaceholder: "Full name",
      businessEmail: "Business email",
      businessEmailPlaceholder: "you@company.com",
      phone: "Phone",
      phonePlaceholder: "+966 …",
      yearsInBusiness: "Years in business",
      yearsOptions: {
        lessThan2: "Less than 2",
        twoToFive: "2 to 5",
        fiveToTen: "5 to 10",
        tenPlus: "10+"
      },
      specialties: "Training specialties",
      specialtiesList: [
        "Leadership Development",
        "Sales Performance",
        "AI & Digital Skills",
        "Compliance",
        "Soft Skills & Communication",
        "Customer Service",
        "Safety Training",
        "Executive Coaching"
      ],
      markets: "Target markets you serve",
      marketsPlaceholder: "e.g., Saudi Arabia, UAE, Qatar",
      message: "Tell us about your ideal client and track record",
      messagePlaceholder: "Typical engagement size, notable clients, differentiators…",
      submit: "Apply to the network",
      submitting: "Submitting…",
      successTitle: "Application received",
      successMessage:
        "Thank you. Our team will review your profile and follow up by email or WhatsApp to discuss next steps. There is no upfront fee, no monthly retainer, and no charge for introductions; providers pay only after a deal is closed."
    }
  },
  contact: {
    chip: "Contact",
    title: "Let's talk",
    subtitle:
      "Whether you deliver training or need it, tell us what you are trying to achieve and we will point you in the right direction.",
    emailLabel: "contact@pontlook.com",
    location: "Supporting companies and training providers",
    hours: "Contact by email",
    form: {
      name: "Name",
      namePlaceholder: "Your full name",
      email: "Email",
      emailPlaceholder: "you@company.com",
      company: "Company",
      companyPlaceholder: "Company name",
      topic: "Topic",
      topicPlaceholder: "Select…",
      topics: {
        provider: "I'm a training provider",
        company: "I'm looking for training",
        partnership: "Strategic partnership",
        media: "Media / speaking",
        other: "Something else"
      },
      message: "Message",
      messagePlaceholder: "How can we help?",
      submit: "Send message",
      submitting: "Sending…",
      successTitle: "Message received",
      successMessage: "Thanks for reaching out. Our team will review your message and follow up by email or WhatsApp."
    }
  },
  footer: {
    about:
      "PontLook is a corporate training matchmaking agency. We diagnose training requirements, search for suitable providers, evaluate fit, and facilitate introductions. Matching is free for companies; providers pay only after a deal closes.",
    location: "31 Continental Dr, Newark, Delaware 19713, US",
    platform: "Company",
    get_in_touch: "Get in touch",
    privacy_policy: "Privacy Policy",
    terms_of_service: "Terms of Service",
    returns_faq: "FAQ",
    badge: "Corporate Training Matchmaking",
    rights: "© 2025-2026 PontLook, operating under Firstnestcare, LLC. All rights reserved."
  },
  trainingCategories: {
    softSkills: "Soft Skills",
    hardSkills: "Hard Skills",
    qhse: "QHSE (Quality, Health, Safety & Environment)",
    collaborativeInnovative: "Collaborative & Innovative Skills",
  },
  heroBento: {
    eyebrow: "GCC Corporate Training · KSA & UAE",
    subtitle:
      "PontLook connects companies with verified training providers across Saudi Arabia, the UAE, and the wider GCC. Free for companies seeking training; providers pay only after a deal is closed.",
    buyerCard: {
      tag: "For Companies & HR Teams",
      title: "Find Training Providers Suited to Your Needs",
      description:
        "Share your training requirement once. We diagnose the need, evaluate suitable providers, and arrange curated introductions at zero cost to your organisation.",
      pills: ["Free for companies", "Accreditation reviewed", "Corporate cohorts"],
      cta: "Find a Training Partner"
    },
    providerCard: {
      tag: "For Training Providers",
      title: "Meet Companies With Real Training Needs",
      description:
        "Skip cold prospecting and low-yield tender portals. PontLook introduces you to relevant corporate opportunities, with no upfront fees and payment only after a deal is closed.",
      pills: ["Relevant introductions", "No charges for introductions", "No monthly retainers"],
      cta: "Join the Provider Network"
    },
    regulatorsLabel: "Accreditation context",
    regulators: ["TVTC & HRDF (KSA)", "ACTVET & OSHAD (Abu Dhabi)", "KHDA (Dubai)", "ISO / NEBOSH / PMI"],
    metrics: [
      { value: "Free", label: "Matching service for companies" },
      { value: "Direct", label: "Companies contract providers directly" },
      { value: "Success-based", label: "Providers pay only after a deal is closed" }
    ]
  },
  processBento: {
    eyebrow: "How It Works",
    title: "Four Steps From Training Need to Provider Introduction",
    stages: [
      {
        tag: "Step 01",
        label: "01 / Understand",
        eyebrow: "Step 01 · Understand the Need",
        headline: "Define the Training Requirement",
        copy: "Share the training objective, audience, delivery format, location, timeline, and who is involved in the decision.",
        subCards: [
          { tag: "01 · Objectives", title: "Training Objective", desc: "A structured brief built for HR and L&D teams." },
          { tag: "02 · Audience", title: "Audience & Cohort", desc: "Confirmed learner group, format, and location." },
          { tag: "03 · Review", title: "Scope Review", desc: "Every requirement is reviewed before any introduction." }
        ]
      },
      {
        tag: "Step 02",
        label: "02 / Search",
        eyebrow: "Step 02 · Search & Shortlist",
        headline: "Search for Suitable Providers",
        copy: "We search our network for training providers with relevant accreditation, sector experience, and the capacity to deliver your scope.",
        subCards: [
          { tag: "01 · Accreditation", title: "Accreditation Review", desc: "Relevant local and international credentials considered." },
          { tag: "02 · Experience", title: "Sector Experience", desc: "Providers reviewed for corporate delivery track record." },
          { tag: "03 · Capacity", title: "Delivery Capacity", desc: "Cohort size, format, and location assessed." }
        ]
      },
      {
        tag: "Step 03",
        label: "03 / Evaluate",
        eyebrow: "Step 03 · Evaluate Fit",
        headline: "Evaluate Alignment",
        copy: "We compare provider experience, trainer credentials, and delivery approach against your requirement.",
        subCards: [
          { tag: "01 · Credentials", title: "Trainer Credentials", desc: "Facilitator expertise and certifications reviewed." },
          { tag: "02 · Proposals", title: "Direct Proposals", desc: "Providers share scope and pricing directly with you." },
          { tag: "03 · Fit", title: "Requirement Fit", desc: "Alignment with objectives, audience, and timeline." }
        ]
      },
      {
        tag: "Step 04",
        label: "04 / Connect",
        eyebrow: "Step 04 · Connect & Contract Directly",
        headline: "Warm Introductions",
        copy: "We facilitate introductions. The company contracts and pays the chosen provider directly for training delivery.",
        subCards: [
          { tag: "01 · Introduction", title: "Relevant Introduction", desc: "Email or WhatsApp introduction to the right contact." },
          { tag: "02 · Commercial", title: "Direct Relationship", desc: "No hidden markups or platform fees for companies." },
          { tag: "03 · Terms", title: "Success-Based", desc: "Providers pay only after a deal is closed." }
        ]
      }
    ]
  },
  featureBento: {
    eyebrow: "Why PontLook",
    title: "Built for Corporate Training Alignment",
    pillars: [
      {
        index: "01 / Diagnose",
        title: "Understand the Requirement",
        eyebrow: "Diagnostic Clarity",
        body: "Clarify whether your teams need leadership capability, technical upskilling, or compliance before committing budget.",
        metric: "Structured briefing · no guesswork"
      },
      {
        index: "02 / Search",
        title: "Search a Relevant Provider Network",
        eyebrow: "Relevant Experience",
        body: "Skip unverified directories. We search for providers with relevant accreditation and corporate delivery experience.",
        metric: "Accreditation reviewed · experience assessed"
      },
      {
        index: "03 / Evaluate",
        title: "Evaluate Fit",
        eyebrow: "Fit Over Volume",
        body: "We compare trainer credentials, delivery capacity, and alignment with your objectives before making an introduction.",
        metric: "Credentials · capacity · alignment"
      },
      {
        index: "04 / Connect",
        title: "Facilitate a Direct Relationship",
        eyebrow: "No Middleman Friction",
        body: "Companies and providers contract directly. PontLook does not deliver training courses or take a markup on delivery.",
        metric: "Direct introduction · direct contract"
      },
      {
        index: "05 / Resources",
        title: "Free Regional L&D Resources",
        eyebrow: "GCC Benchmarks",
        body: "Access practical workforce guides, planning frameworks, and corporate training templates in our resource library.",
        metric: "Free GCC guides & templates"
      }
    ]
  },
  bottomConversion: {
    eyebrow: "START WITH A SHORT BRIEF",
    title: "Ready to Connect With the Right Partner?",
    subtitle:
      "Whether you are a company building a high-performing team or a training provider looking for relevant corporate opportunities, start with a short conversation.",
    primaryCta: "Submit a Brief or Apply",
    secondaryCta: "Explore the Resource Library"
  },
  pages: {
    home: {
      h1: "The Bridge Between Corporate Training Needs and Verified Expertise",
      subtitle:
        "PontLook is a corporate training matchmaking agency connecting companies in Saudi Arabia, the UAE, and the GCC with verified training providers. Matching is free for companies, while providers pay no upfront fees and only pay after a deal is closed.",
      buyerCta: "Find a Training Partner",
      providerCta: "Join the Provider Network",
      routes: {
        buyer: {
          eyebrow: "For companies seeking training",
          title: "Find a Training Partner",
          desc: "We diagnose your training requirement, evaluate suitable providers, and arrange curated introductions at zero cost to your organisation.",
          cta: "Start a training request"
        },
        provider: {
          eyebrow: "For training providers",
          title: "Join the Provider Network",
          desc: "Receive qualified corporate opportunities, build direct buyer relationships, and pay no monthly retainers - only after a deal is closed.",
          cta: "Apply to the network"
        }
      },
      process: {
        eyebrow: "How the matching service works",
        title: "Four steps from training need to the right provider",
        subtitle:
          "A structured process designed to reduce guesswork for companies and wasted prospecting for providers.",
        steps: [
          {
            num: "1",
            title: "Understand the Need",
            desc: "We clarify the training objective, audience, format, location, timeline, and decision-makers involved."
          },
          {
            num: "2",
            title: "Search & Shortlist",
            desc: "We search our provider network and shortlist firms with relevant accreditation and delivery experience."
          },
          {
            num: "3",
            title: "Evaluate Fit",
            desc: "We assess sector experience, trainer credentials, capacity, and alignment with your requirement."
          },
          {
            num: "4",
            title: "Connect & Contract Directly",
            desc: "We arrange warm introductions. You contract and pay the chosen provider directly for training delivery."
          }
        ]
      },
      verification: {
        eyebrow: "How we verify & our standards",
        title: "What “verified provider” means at PontLook",
        intro:
          "We review providers against clear operating standards before including them in a shortlist. Verification is a screening process, not an endorsement or a guarantee of outcomes.",
        items: [
          {
            title: "Commercial registration",
            desc: "The provider must be a legally registered training business able to contract and invoice corporates."
          },
          {
            title: "Relevant local accreditation",
            desc: "We look for applicable regulatory accreditation, such as TVTC or HRDF in Saudi Arabia and KHDA or ACTVET in the UAE where relevant."
          },
          {
            title: "Trainer credentials",
            desc: "Facilitators are reviewed for subject expertise, recognised certifications, and relevant delivery history."
          },
          {
            title: "Corporate delivery capacity",
            desc: "We assess whether the provider can deliver to corporate cohorts at the required scale, format, and location."
          }
        ],
        disclaimer:
          "PontLook does not deliver training courses itself. We diagnose requirements, search for suitable providers, evaluate fit, and facilitate introductions."
      },
      links: {
        title: "Explore PontLook",
        items: [
          { label: "Find corporate training providers in the GCC", href: "find-training" },
          { label: "Join the corporate training provider network", href: "for-providers" },
          { label: "Learn who we are and how we operate", href: "who-we-are" },
          { label: "Read frequently asked questions", href: "faq" },
          { label: "Browse corporate training resources", href: "resources" }
        ]
      }
    },
    findTraining: {
      eyebrow: "The bridge for corporate training",
      h1: "Find training providers suited to your company's needs",
      intro:
        "PontLook helps your organisation clarify its training needs, search for suitable training providers, evaluate the options against your requirements and arrange introductions.",
      introSecondary:
        "The matching service is free for companies. You contract and pay the selected provider directly.",
      cta: "Request a training match",
      ctaSecondary: "How matching works",
      heroMeta: [
        { value: "Free", label: "For companies" },
        { value: "Direct", label: "Contract with provider" },
        { value: "Four steps", label: "Diagnose, search, evaluate, match" }
      ],
      pillars: [
        {
          title: "Requirement-led search",
          desc: "Every search starts from your objective, audience and constraints."
        },
        {
          title: "Provider evaluation",
          desc: "We review the information providers share against your requirement."
        },
        {
          title: "Free for companies",
          desc: "No fee to your organisation for the matching service."
        },
        {
          title: "Direct contract",
          desc: "You contract and pay the selected provider directly."
        }
      ],
      role: {
        label: "How PontLook works",
        title: "A matchmaking agency, not a training provider.",
        body:
          "PontLook identifies your organisation's training needs, searches for suitable training providers, evaluates relevant options and facilitates introductions. Training is delivered and contracted directly with the provider you choose.",
        items: [
          {
            title: "We diagnose",
            desc: "Objectives, audience, format, location and timeline are clarified before any search begins."
          },
          {
            title: "We search and evaluate",
            desc: "Providers are reviewed against your requirement before any introduction is arranged."
          },
          {
            title: "You decide",
            desc: "You meet suitable providers, compare their proposals and agree terms directly."
          }
        ]
      },
      journeys: {
        title: "Two simple journeys",
        subtitle: "One process, two sides. Choose the path that fits your organisation.",
        company: {
          label: "For companies",
          title: "Find the right training partner",
          desc: "Share your requirement once and meet providers whose expertise matches it. No cost to your organisation.",
          cta: "Request training matches"
        },
        provider: {
          label: "For training providers",
          title: "Meet companies with defined training needs",
          desc: "Reach organisations with a defined requirement. No upfront fees; providers pay only after a deal is closed.",
          cta: "Apply as a provider"
        }
      },
      receive: {
        title: "How we evaluate providers",
        intro:
          "We review the information providers share against your training requirement before arranging an introduction.",
        items: [
          {
            title: "Fit with your brief",
            desc: "We compare the provider's stated expertise and delivery approach with your objective, audience, format, location and timeline."
          },
          {
            title: "Registration and accreditation context",
            desc: "We review the registration and relevant accreditation information a provider shares for the markets and scope in the brief."
          },
          {
            title: "Trainer background",
            desc: "We consider the trainer qualifications and experience shared for the proposed programme."
          },
          {
            title: "Delivery capacity",
            desc: "We consider whether the provider describes the capacity to deliver to your cohort in the required format and location."
          }
        ],
        note:
          "Review is a screening step, not an endorsement of results. Your organisation makes the final choice and contracts directly with the provider."
      },
      after: {
        title: "Steps to finding a training partner",
        intro: "Three clear steps from requirement to introduction.",
        steps: [
          {
            title: "Share your training needs",
            desc: "Tell us about your organisation's training requirements and what you are looking for."
          },
          {
            title: "Provider search and evaluation",
            desc: "PontLook searches for relevant training providers and reviews their suitability against your requirements."
          },
          {
            title: "Meet suitable providers",
            desc: "We arrange introductions so you can discuss the training approach and proposals directly with the providers."
          }
        ]
      },
      gcc: {
        title: "Free for companies",
        body:
          "The matching service is free for your organisation. You contract with and pay the selected training provider directly. Providers pay PontLook only after a deal closes.",
        cta: "Request a training match"
      },
      freeNote:
        "Tell us about your training objective, audience, format, location and timeline. We will review the requirement and contact you to discuss suitable provider options.",
      faqLink: "Read common questions",
      resourcesLink: "Explore training resources"
    },
    forProviders: {
      eyebrow: "For training providers",
      h1: "Spend Less Time Prospecting. Meet Companies With Real Training Needs.",
      intro:
        "PontLook helps training firms reach companies seeking training without cold prospecting or low-yield tender portals. No upfront fees, no monthly retainers, and no charges for introductions - you pay only after a deal is closed.",
      why: {
        title: "Reach companies seeking training without cold prospecting",
        body:
          "Tender portals are crowded and cold outreach is expensive. PontLook reviews corporate training requirements and introduces providers whose expertise matches the need.",
        points: [
          "Companies with a defined training requirement, not a raw contact list",
          "Context on topic, audience, format, location, and decision-maker involvement",
          "Relevant introductions rather than mass blasts",
          "A direct commercial relationship with the company"
        ]
      },
      receive: {
        title: "What you receive",
        items: [
          {
            title: "Qualified Corporate Opportunities",
            desc: "Each opportunity includes the training topic, audience, format, location, and decision-maker involvement."
          },
          {
            title: "Relevant Introductions (Not Mass Blasts)",
            desc: "We introduce providers whose expertise and accreditation match the requirement."
          },
          {
            title: "Direct Commercial Relationship",
            desc: "You contract and invoice the company directly. PontLook does not sit in the middle of delivery."
          }
        ]
      },
      terms: {
        title: "Success-based commercial terms",
        items: [
          {
            title: "No Upfront or Monthly Fees",
            desc: "There is no joining fee and no monthly retainer to remain in the network."
          },
          {
            title: "No Charges for Introductions",
            desc: "We do not charge for introductions, contact details, or discovery calls."
          },
          {
            title: "Pay Only After a Deal Is Closed",
            desc: "PontLook's provider-side fee is triggered only when a deal with an introduced company is closed."
          }
        ]
      },
      cta: "Apply to the Provider Network",
      faqLink: "Read common questions from providers",
      resourcesLink: "Explore corporate training resources"
    },
    whoWeAre: {
      meta: {
        title: "About PontLook | Corporate Training Matchmaking Agency",
        description:
          "PontLook is a matchmaking agency connecting companies that need training with providers who can deliver it. Free for companies; providers pay after a deal."
      },
      hero: {
        eyebrow: "Who we are",
        h1Lead: "About PontLook:",
        h1Accent: "a corporate training matchmaking agency",
        intro:
          "PontLook connects companies that need workforce training with suitable training providers across the GCC. Companies use our diagnosis, search, evaluation, and matching service free of charge, while training providers pay only after a deal is closed.",
        primaryCta: "Request training matches",
        secondaryCta: "Apply to join the network",
        note: "Free for companies · Provider fees after a closed deal"
      },
      why: {
        eyebrow: "Why we exist",
        heading: "What PontLook does",
        body:
          "Finding the right training partner takes significant internal effort. HR and operations teams often spend weeks sorting through broad vendor lists, comparing inconsistent proposals, and verifying provider credentials without knowing who truly fits their cohort.",
        note:
          "At the same time, capable training firms spend valuable resources chasing cold prospects and responding to poorly defined requests. PontLook exists to remove that friction on both sides."
      },
      role: {
        eyebrow: "Our role and boundaries",
        heading: "What PontLook Is and Is Not",
        intro:
          "PontLook manages the qualification and introduction process between corporate buyers and training firms so both sides engage with clarity.",
        is: {
          label: "What PontLook is",
          title: "A matchmaking agency and commercial partner.",
          body:
            "A corporate training matchmaking agency that diagnoses requirements, searches for suitable providers, evaluates fit, and facilitates introductions. A commercial partner for training firms that earns its fee only when a matched opportunity results in a closed deal. A free matching service for organisations seeking workforce training.",
          cta: "Request training matches"
        },
        isNot: {
          label: "What PontLook is not",
          title: "Not a training firm, directory, or lead broker.",
          body:
            "Not a training firm: training providers design and deliver all training programmes. Not a passive directory: we do not list hundreds of unscreened vendors or leave companies to filter unsolicited outreach. Not a pay-per-lead broker or consultancy: our focus is accurate matchmaking, not selling raw contact lists or delivering advisory engagements.",
          cta: "Apply to join the network"
        }
      },
      process: {
        eyebrow: "How we work",
        heading: "How matching works",
        intro: "Every engagement follows a structured four-step agency process managed by our team.",
        steps: [
          {
            title: "Diagnose the Requirement",
            body:
              "We review the organisation's training objectives, target audience, delivery preferences, and regulatory or accreditation requirements so the brief is clear before outreach begins."
          },
          {
            title: "Search for Relevant Providers",
            body:
              "We identify training firms with demonstrated subject-matter capability and operational readiness for the specific market and cohort."
          },
          {
            title: "Evaluate Provider Fit",
            body:
              "We assess potential providers against the company's scope, credentials, and delivery requirements to narrow the field to relevant options."
          },
          {
            title: "Match and Introduce",
            body:
              "We facilitate a direct introduction between the company seeking training and suitable provider options so both sides can review proposals and move forward directly."
          }
        ],
        note: "Our role ends at the introduction."
      },
      audiences: {
        eyebrow: "Two audiences, clear commitments",
        headingLead: "Who we ",
        headingAccent: "serve",
        company: {
          label: "For companies looking for training",
          heading: "Structured support, at no cost.",
          body:
            "What you receive: structured support diagnosing your requirement, evaluating suitable providers, and receiving relevant introductions. What it costs: free of charge. Companies pay nothing to PontLook for our diagnosis, search, evaluation, and matching service. Why it works: you save procurement time and review only providers aligned with your specific training scope."
        },
        provider: {
          label: "For training providers",
          heading: "Relevant opportunities, not cold prospecting.",
          body:
            "What you receive: access to companies with defined workforce training needs that match your expertise and delivery capabilities. What it costs: no upfront fees and no monthly retainer. Providers pay PontLook an agreed fee only after a deal is closed. Why it works: your business development effort stays focused on relevant corporate opportunities rather than cold prospecting.",
          tags: ["No upfront fees", "No monthly retainer", "Pay only after a closed deal"]
        },
        flow: {
          company: "Company",
          companyNote: "Pays nothing to PontLook",
          centre: "PontLook",
          centreNote: "Diagnose, search, evaluate, match",
          provider: "Training provider",
          providerNote: "Delivers the training",
          free: "Free of charge",
          fee: "Fee only after a closed deal"
        }
      },
      cta: {
        ctaHeading: "Ready to Take the Next Step?",
        companyCta: "Request training matches",
        providerCta: "Apply to join the network"
      }
    },
    faq: {
      eyebrow: "Help & information",
      title: "Frequently asked questions",
      intro:
        "Answers about PontLook's matching service for companies and training providers, including how fees work. Free for companies; providers pay after a deal closes.",
      categories: [
        {
          title: "About PontLook",
          items: [
            {
              q: "What is PontLook?",
              a: "PontLook is a corporate training matchmaking agency. We diagnose training requirements, search for suitable providers, evaluate fit, and facilitate introductions between companies and training providers across Saudi Arabia, the UAE, and the wider GCC."
            },
            {
              q: "Does PontLook deliver training courses itself?",
              a: "No. PontLook does not deliver training courses and does not employ trainers. We focus on understanding the requirement, searching for suitable providers, evaluating fit, and facilitating introductions. The company contracts directly with the chosen provider for delivery."
            },
            {
              q: "Which countries does PontLook cover?",
              a: "PontLook focuses primarily on Saudi Arabia (KSA) and the United Arab Emirates (UAE). We also review and support requests across the wider GCC - Qatar, Kuwait, Bahrain, and Oman - based on provider availability."
            }
          ]
        },
        {
          title: "For companies seeking training",
          items: [
            {
              q: "Is PontLook really free for companies?",
              a: "Yes. The matching service is free for companies seeking training. There are no fees or markups charged to companies for the matching service. You contract and pay the chosen training provider directly for training delivery."
            },
            {
              q: "How does PontLook evaluate providers?",
              a: "We review providers against commercial registration, relevant local regulatory accreditation such as TVTC or HRDF in KSA and KHDA or ACTVET in the UAE where applicable, trainer credentials, and corporate delivery capacity. Review is a screening step, not an endorsement of outcomes."
            },
            {
              q: "What happens after submitting a training request?",
              a: "Our team reviews your requirement, searches for providers with relevant accreditation and delivery experience, and arranges introductions. You then receive proposals directly from providers and choose who to contract with."
            }
          ]
        },
        {
          title: "For training providers",
          items: [
            {
              q: "How much does it cost for a training provider to join PontLook?",
              a: "There is no upfront fee, no monthly retainer, and no charge for introductions. Training providers pay PontLook an agreed fee only after a deal is closed with an introduced company."
            },
            {
              q: "Are opportunities sent to only one provider?",
              a: "Not necessarily. We curate a shortlist based on the requirement, and the number of providers introduced depends on the scope and the availability of suitable firms. We do not claim exclusivity unless it is agreed in writing."
            },
            {
              q: "How does PontLook connect providers with companies?",
              a: "We review the company's training requirement, look for providers whose expertise and delivery capacity match it, and arrange introductions so both sides can discuss the requirement directly."
            }
          ]
        },
        {
          title: "Fees and payment",
          items: [
            {
              q: "What qualifies as a “closed deal”?",
              a: "A closed deal means a company introduced through PontLook has agreed commercial terms with the provider for training delivery. Discovery calls, proposals, and introductions on their own do not trigger a fee."
            },
            {
              q: "When do providers pay PontLook?",
              a: "Only after a deal with an introduced company is closed. There are no upfront fees and no monthly retainer."
            },
            {
              q: "Do companies pay PontLook anything?",
              a: "No. Companies use the matching service free of charge and contract with and pay the chosen training provider directly."
            }
          ]
        },
        {
          title: "Contact",
          items: [
            {
              q: "How can I contact PontLook?",
              a: "Email contact@pontlook.com or use the contact page to reach our team."
            },
            {
              q: "How can I request a training match?",
              a: "Companies can submit a training request through the Find Training page. Training providers can apply through the For Providers page."
            }
          ]
        }
      ],
      stillTitle: "Still have questions?",
      stillBody:
        "Reach out to our team to discuss your specific requirement or how PontLook works for your organisation.",
      contactCta: "Contact Us"
    }
  }
};

export type Dictionary = typeof en;
