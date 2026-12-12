/**
 * Central configuration file for Hawkeye Web Solutions.
 *
 * Edit business details, contact destinations, social URLs, and portfolio items
 * in this single file — no need to hunt through individual components.
 */

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconKey:
    | 'globe'
    | 'plug'
    | 'bot'
    | 'sparkles'
    | 'search'
    | 'wrench'
    | 'share';
  accent: string;
  features: string[];
  note?: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  description: string;
  /** Clearly indicates whether this is a capability demo concept or a live client project */
  isDemo: boolean;
  demoLabel: string;
  /** Desktop mockup or screenshot path (place files in /public/portfolio/ or use a full URL) */
  desktopImage: string;
  desktopAlt: string;
  /** Optional mobile mockup or screenshot path */
  mobileImage?: string;
  mobileAlt?: string;
  /** Display URL shown in the browser address bar */
  displayUrl: string;
  /** Optional real external URL. Leave empty for demo previews to open the interactive showcase modal instead of a dead link. */
  liveUrl?: string;
  highlights: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconKey: 'shield' | 'clock' | 'compass' | 'message';
}

export const siteConfig = {
  agency: {
    name: 'Hawkeye Web Solutions',
    shortName: 'Hawkeye',
    tagline: 'Building Digital Experiences That Move Businesses Forward.',
    heroLabel: 'HAWKEYE WEB SOLUTIONS · DIGITAL EXPERIENCES THAT MATTER',
    copyrightYear: 2026,
    /**
     * Optional custom logo image URL. Leave empty to use the built-in
     * vector Hawkeye emblem & Space Grotesk wordmark.
     */
    logoImageUrl: '',
    /** Official transparent full logo & hawk emblem assets */
    heroLogoUrl: '/brand/hawkeye-logo-full.png',
    emblemUrl: '/brand/hawkeye-emblem.png',
  },

  contact: {
    /**
     * Configurable business email placeholder — replace before launch.
     */
    email: 'hello@hawkeyewebsolutions.com',
    /**
     * WhatsApp number in international digits-only format (no + or spaces).
     * Example: '919468322048'
     */
    whatsappNumber: '919468322048',
    /** Human-readable display format for the WhatsApp number */
    whatsappDisplay: '+91 94683 22048',
    whatsappDefaultMessage:
      "Hi Hawkeye Web Solutions! I'm interested in your services and would like to discuss a project.",
    /**
     * Social profile URLs & display handles.
     */
    instagramUrl: 'https://www.instagram.com/hawkeye.websolutions/',
    instagramHandle: '@hawkeye.websolutions',
    facebookUrl: 'https://www.facebook.com/profile.php?id=61597240869982',
    facebookHandle: 'Hawkeye Web Solutions',
    /**
     * Contact form submission endpoint (e.g. Formspree, Web3Forms, or your custom API route).
     * Leave as an empty string '' when no backend is connected yet; the form will validate
     * inputs and provide a direct WhatsApp / email handoff instead of faking a submission.
     */
    formEndpoint: '',
  },

  legal: {
    /**
     * Optional launch-time legal policy metadata. Leave empty until confirmed;
     * unconfigured fields display their standard [Insert ...] marker cleanly.
     */
    lastUpdated: '',
    websiteUrl: 'https://www.hawkeyewebsolutions.com',
    jurisdictionCity: '',
  },

  navigation: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Our Work', href: '/our-work' },
    { label: 'FAQs', href: '/faqs' },
    { label: 'Contact Us', href: '/contact' },
  ],

  pageMeta: {
    '/': {
      title: 'Hawkeye Web Solutions | Website Design, AI & Digital Solutions',
      description:
        'Hawkeye Web Solutions builds modern websites, AI-powered chatbots and digital solutions to help businesses strengthen their online presence.',
    },
    '/services': {
      title: 'Services | Hawkeye Web Solutions',
      description:
        'Explore website design & development, integrations, AI chatbot solutions, UX & performance, SEO, maintenance & support, and social media creatives.',
    },
    '/our-work': {
      title: 'Our Work | Hawkeye Web Solutions',
      description:
        'Browse interactive website demos and digital studio concepts built with modern web design, responsive craft and thoughtful technology.',
    },
    '/faqs': {
      title: 'FAQs | Hawkeye Web Solutions',
      description:
        'Answers to common questions about website pricing, development timelines, ownership, hosting, WhatsApp & AI integrations, and SEO.',
    },
    '/contact': {
      title: 'Contact Us | Hawkeye Web Solutions',
      description:
        'Get in touch with Hawkeye Web Solutions via WhatsApp or our project enquiry form to request a customised quotation.',
    },
    '/terms-and-conditions': {
      title: 'Terms & Conditions | Hawkeye Web Solutions',
      description:
        'Terms & Conditions governing website access and enquiries with Hawkeye Web Solutions.',
    },
    '/privacy-policy': {
      title: 'Privacy Policy | Hawkeye Web Solutions',
      description:
        'Privacy Policy detailing how Hawkeye Web Solutions collects, uses and protects enquiry information.',
    },
  } as Record<string, { title: string; description: string }>,

  tickerRows: {
    rowOne: [
      { label: 'WEBSITE DESIGN & DEVELOPMENT', filled: true },
      { label: 'AI SOLUTIONS', filled: false },
      { label: 'WEBSITE EXPERIENCE & PERFORMANCE', filled: true },
      { label: 'WEBSITE INTEGRATIONS', filled: false },
      { label: 'SEO', filled: true },
      { label: 'WEBSITE MAINTENANCE & SUPPORT', filled: false },
      { label: 'SOCIAL MEDIA CONTENT CREATION', filled: true },
      { label: 'INTELLIGENT DIGITAL EXPERIENCES', filled: false },
    ],
    rowTwo: [
      { label: 'AI-POWERED SOLUTIONS', filled: false },
      { label: 'WEBSITE EXPERIENCE & PERFORMANCE', filled: true },
      { label: 'CONVERSION-FOCUSED WEBSITES', filled: false },
      { label: 'SOCIAL MEDIA CONTENT CREATION', filled: true },
      { label: 'SMART BUSINESS INTEGRATIONS', filled: false },
      { label: 'WEBSITE DESIGN & DEVELOPMENT', filled: true },
      { label: 'WEBSITE MAINTENANCE & SUPPORT', filled: false },
      { label: 'SEO', filled: true },
    ],
  },

  hero: {
    headline: 'Your Business Deserves a Powerful Digital Presence.',
    subheadline:
      'We create stunning websites, smart AI solutions and engaging digital experiences that help businesses stand out and connect with their customers.',
    primaryCta: 'Get a Free Quote',
    secondaryCta: 'Explore Our Work',
    floatingChips: [
      { id: 'strategy', label: 'Strategy' },
      { id: 'uiux', label: 'UI/UX Design' },
      { id: 'webdev', label: 'Web Development' },
      { id: 'ai', label: 'AI Integration' },
      { id: 'seo', label: 'SEO' },
      { id: 'performance', label: 'Performance' },
      { id: 'automation', label: 'Automation' },
      { id: 'support', label: 'Support' },
    ],
  },

  about: {
    heading: 'Building Digital Experiences That Make an Impact.',
    description:
      'At Hawkeye Web Solutions, we help businesses establish and strengthen their online presence through modern websites, intelligent integrations and creative digital solutions. Our focus is simple: combine great design with practical technology to create digital experiences that work for your business.',
    supportingStatement:
      'Every interface we craft pairs visual clarity, responsive engineering and purposeful integrations so visitors can understand what you offer and reach you effortlessly.',
  },

  services: {
    heading: 'Everything You Need to Grow Online.',
    subheadline:
      'From building your digital presence to connecting the tools that make your business work smarter, we bring everything together under one roof.',
    items: [
      {
        id: 'web-design-development',
        number: '01',
        title: 'Website Design & Development',
        description:
          'Modern, responsive and visually engaging websites designed around your business and its goals.',
        iconKey: 'globe',
        accent: 'from-blue-500/20 to-cyan-400/10',
        features: [
          'Custom Business Websites',
          'Landing Page Design',
          'Professional Portfolio Websites',
          'Multi-page Business Websites',
          'Website Redesign & Modernisation',
          'Responsive Mobile-Friendly Websites',
        ],
      },
      {
        id: 'website-integrations',
        number: '02',
        title: 'Website Integrations',
        description:
          'Connect your website with the tools your customers already use.',
        iconKey: 'plug',
        accent: 'from-cyan-500/20 to-blue-500/10',
        features: [
          'WhatsApp Click-to-Chat Integration',
          'Social Media Integration',
          'Google Maps Integration',
          'Contact & Enquiry Forms',
          'Appointment Booking Integration',
          'Google Analytics Integration',
        ],
      },
      {
        id: 'ai-solutions',
        number: '03',
        title: 'AI Solutions',
        description:
          'Make your website more interactive and helpful with intelligent AI-powered assistance.',
        iconKey: 'bot',
        accent: 'from-sky-500/20 to-indigo-500/10',
        features: ['AI Chatbot Integration'],
        note: 'The chatbot answers common business questions, provides information about your services and collects customer enquiries based on information supplied by your business.',
      },
      {
        id: 'experience-performance',
        number: '04',
        title: 'Website Experience & Performance',
        description:
          'Create memorable digital experiences through thoughtful design, fluid interactions and smooth performance.',
        iconKey: 'sparkles',
        accent: 'from-blue-400/20 to-cyan-300/10',
        features: [
          'Modern UI/UX Design',
          'Premium Motion Graphics & Animations',
          'Interactive Website Elements',
          'Website Speed & Performance Optimisation',
        ],
      },
      {
        id: 'seo',
        number: '05',
        title: 'Search Engine Optimisation',
        description:
          'Build a search-engine-friendly website with the right technical and content foundations.',
        iconKey: 'search',
        accent: 'from-cyan-400/20 to-teal-400/10',
        features: [
          'On-Page SEO',
          'Technical SEO Setup',
          'Local SEO Setup',
          'Google Search Console & Indexing Setup',
        ],
      },
      {
        id: 'maintenance-support',
        number: '06',
        title: 'Website Maintenance & Support',
        description:
          'Keep your website updated, functional and running smoothly.',
        iconKey: 'wrench',
        accent: 'from-indigo-500/20 to-blue-500/10',
        features: [
          'Website Updates & Content Changes',
          'Bug Fixes',
          'Website Monitoring',
          'Technical Support',
        ],
      },
      {
        id: 'social-media-content',
        number: '07',
        title: 'Social Media Content Creation',
        description:
          'Create visually consistent social media content that helps your brand stay active and engaging.',
        iconKey: 'share',
        accent: 'from-sky-400/20 to-cyan-400/10',
        features: [
          'Instagram and Facebook post designs',
          'Promotional and festive creatives',
          'Educational carousel posts',
          'Captions and hashtag suggestions',
        ],
      },
    ] satisfies ServiceItem[],
  },

  whyWebsite: {
    heading: 'Your Website Is Your Digital Storefront.',
    subheadline:
      'Your website is often the first impression customers have of your business. Make it count.',
    benefits: [
      {
        id: 'credibility',
        title: 'Build Credibility',
        description:
          'A professional website helps establish trust and presents your business in a polished, credible way.',
        iconKey: 'shield',
      },
      {
        id: 'available',
        title: 'Available Around the Clock',
        description:
          'Your customers can explore your services and business information whenever they need it.',
        iconKey: 'clock',
      },
      {
        id: 'reach',
        title: 'Reach More Customers',
        description:
          'Make it easier for potential customers to discover your business and learn what you offer.',
        iconKey: 'compass',
      },
      {
        id: 'enquiries',
        title: 'Generate More Enquiries',
        description:
          'Give visitors convenient ways to contact your business through WhatsApp, enquiry forms and other integrations.',
        iconKey: 'message',
      },
    ] satisfies BenefitItem[],
  },

  portfolio: {
    heading: 'Good Work Speaks for Itself.',
    subheadline:
      'Explore a selection of digital experiences created with thoughtful design and modern technology.',
    demoNotice:
      'The concepts below are clearly labelled demo projects created to showcase layout craft, responsive design and interactive architecture.',
    projects: [
      {
        id: 'vertex-ai-studio',
        title: 'Vertex AI Studio',
        category: 'SaaS & AI Platform · Demo Concept',
        description:
          'A futuristic web interface showcasing an AI assistant workflow, live service enquiry capture and interactive telemetry panels.',
        isDemo: true,
        demoLabel: 'Demo Project',
        desktopImage: '/portfolio/vertex-desktop.svg',
        desktopAlt: 'Vertex AI Studio desktop website concept featuring dark glassmorphism AI assistant UI',
        mobileImage: '/portfolio/vertex-mobile.svg',
        mobileAlt: 'Vertex AI Studio mobile responsive view',
        displayUrl: 'demo.hawkeye.studio/vertex-ai',
        liveUrl: '',
        highlights: ['AI Chatbot UI', 'Glassmorphism Interface', 'Responsive Layout'],
      },
      {
        id: 'aurelia-hospitality',
        title: 'Aurelia Hospitality',
        category: 'Boutique Hospitality · Demo Concept',
        description:
          'An editorial multi-page hospitality concept pairing refined typography, instant enquiry bar and mobile-first room exploration.',
        isDemo: true,
        demoLabel: 'Demo Project',
        desktopImage: '/portfolio/aurelia-desktop.svg',
        desktopAlt: 'Aurelia Hospitality desktop website concept with reservation bar and suite showcase',
        mobileImage: '/portfolio/aurelia-mobile.svg',
        mobileAlt: 'Aurelia Hospitality mobile responsive view',
        displayUrl: 'demo.hawkeye.studio/aurelia',
        liveUrl: '',
        highlights: ['Custom Business Website', 'Booking Integration UI', 'Editorial Typography'],
      },
      {
        id: 'kinetix-commerce',
        title: 'Kinetix Commerce',
        category: 'Modern Product Showcase · Demo Concept',
        description:
          'A high-contrast product landing experience with interactive variant selection, crisp motion hierarchy and fast mobile navigation.',
        isDemo: true,
        demoLabel: 'Demo Project',
        desktopImage: '/portfolio/kinetix-desktop.svg',
        desktopAlt: 'Kinetix Commerce desktop landing page concept with interactive product showcase',
        mobileImage: '/portfolio/kinetix-mobile.svg',
        mobileAlt: 'Kinetix Commerce mobile responsive view',
        displayUrl: 'demo.hawkeye.studio/kinetix',
        liveUrl: '',
        highlights: ['Landing Page Design', 'Interactive Variants', 'Performance First'],
      },
      {
        id: 'pulseflow-advisory',
        title: 'PulseFlow Advisory',
        category: 'B2B & Consulting · Demo Concept',
        description:
          'A conversion-focused business website integrating appointment scheduling, WhatsApp click-to-chat and structured service tiers.',
        isDemo: true,
        demoLabel: 'Demo Project',
        desktopImage: '/portfolio/pulseflow-desktop.svg',
        desktopAlt: 'PulseFlow Advisory desktop website concept with appointment scheduling and WhatsApp button',
        mobileImage: '/portfolio/pulseflow-mobile.svg',
        mobileAlt: 'PulseFlow Advisory mobile responsive view',
        displayUrl: 'demo.hawkeye.studio/pulseflow',
        liveUrl: '',
        highlights: ['Appointment Booking', 'WhatsApp Click-to-Chat', 'SEO Foundation'],
      },
    ] satisfies PortfolioProject[],
  },

  process: {
    heading: 'Simple Process. Stunning Results.',
    steps: [
      {
        step: 'STEP 1',
        title: 'DISCOVER',
        description:
          'Tell us about your business, goals and website requirements.',
      },
      {
        step: 'STEP 2',
        title: 'DESIGN & DEVELOP',
        description:
          'We create a modern website tailored to your brand and requirements.',
      },
      {
        step: 'STEP 3',
        title: 'REVIEW & REFINE',
        description:
          'Review your website and share feedback so we can make the agreed refinements.',
      },
      {
        step: 'STEP 4',
        title: 'LAUNCH',
        description:
          'Once approved, we deploy your website and get your online presence live.',
      },
    ] satisfies ProcessStep[],
  },

  fastDelivery: {
    hours: '48',
    headline: 'Your Website. Ready in as Little as 48 Hours.',
    description:
      'We value your time. Eligible standard websites can be delivered within 48 hours once we receive the required content, images, approvals and advance payment. Larger or more complex projects may require additional time.',
    ctaLabel: 'Start Your Project',
  },

  faq: {
    heading: "Got Questions? We've Got Answers.",
    items: [
      {
        id: 'faq-businesses',
        question: 'What types of businesses do you work with?',
        answer:
          'We work with growing businesses, local service providers, clinics, hospitality venues, consultants and emerging brands looking to strengthen their online presence with modern websites, integrations and AI solutions.',
      },
      {
        id: 'faq-cost',
        question: 'How much does a website cost?',
        answer:
          'Website pricing depends on the design, number of pages, functionality and integrations required. We provide a customised quote after understanding your requirements.',
      },
      {
        id: 'faq-timeline',
        question: 'How long does website development take?',
        answer:
          'Eligible standard websites can be delivered within 48 hours once we receive all required content, images, approvals and advance payment. Larger or more complex projects may require additional time.',
      },
      {
        id: 'faq-mobile',
        question: 'Will my website work on mobile devices?',
        answer:
          'Yes. All our websites are designed to be responsive and work cleanly across mobile phones, tablets and desktop screens.',
      },
      {
        id: 'faq-ownership',
        question: 'Who owns the website and its source code?',
        answer:
          'Ownership and usage rights for client-specific deliverables and source code are clearly defined and agreed upon in the relevant written project agreement before work begins.',
      },
      {
        id: 'faq-hosting',
        question: 'Do you provide hosting and domain registration?',
        answer:
          'We help you connect your domain and hosting and deploy your website. Domain and hosting charges are separate and are generally paid directly by the client.',
      },
      {
        id: 'faq-updates',
        question: 'Can I request changes after the website is launched?',
        answer:
          'Yes. We can assist with content updates, image replacements, bug fixes and other modifications after launch, with scope and charges agreed based on the changes required.',
      },
      {
        id: 'faq-maintenance',
        question: 'Do you provide ongoing maintenance?',
        answer:
          'Yes. Our Website Maintenance & Support service covers content updates, bug fixes, website monitoring and technical support based on your agreed support requirements.',
      },
      {
        id: 'faq-integrations',
        question: 'Can you integrate WhatsApp and AI chatbots?',
        answer:
          'Yes. We can integrate WhatsApp click-to-chat buttons and AI chatbots that answer common customer questions, share service details and collect enquiries based on information provided by your business.',
      },
      {
        id: 'faq-seo',
        question: 'Do you provide SEO services?',
        answer:
          'Yes. We provide on-page SEO, technical SEO setup, local SEO foundations and Google Search Console & indexing setup so your website is structured clearly for search engines.',
      },
    ] satisfies FaqItem[],
  },

  quotations: {
    heading: 'Solutions Tailored to Your Business.',
    description:
      "Every business has different requirements. Tell us what you're looking to build, and we'll provide a customised quotation based on your project.",
    highlights: [
      'Customised pricing',
      'Clear project scope',
      'No hidden charges',
    ],
    ctaLabel: 'Request a Free Quote',
  },

  contactSection: {
    heading: "Let's Build Something Great Together.",
    subheadline:
      "Have a project in mind? Tell us what you need, and let's bring your ideas to life.",
  },
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const number = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, '');
  const message = customMessage ?? siteConfig.contact.whatsappDefaultMessage;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
