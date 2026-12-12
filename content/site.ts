// Every word on the site lives in this file. Components read from it and contain no copy.
// Rules: no em dashes. [Square bracket] values are placeholders: they stay visible until
// real values replace them, and nothing here is invented to fill them.

export type Status =
  | "live"
  | "active"
  | "code"
  | "demo"
  | "takehome"
  | "private"
  | "archive";
export type Filter = "gtm" | "web" | "content" | "earlier";
export type FeedLine = { time: string; tag: string; text: string };
export type Company = {
  id: string;
  name: string;
  /** Name as shown on the experience row, when it differs from `name`. */
  fullName?: string;
  line: string;
  logo?: string;
  /** Width-to-height ratio of a wide logo, so it is not shrunk into a square. */
  logoAspect?: number;
  /** Square version of a wide logo, for small square spots like the experience list. */
  mark?: string;
  brandColor?: string;
};
export type Stat = { value: string; label: string; source: string; hidden?: boolean };
export type Role = {
  companyId: string;
  title: string;
  dates: string;
  location: string;
  tags: string[];
  summary: string;
  bullets: string[];
  tools: string[];
};
export type CaseNote = {
  eyebrow: string;
  title: string;
  problem: string;
  action: string;
  result: string;
  stat: { value: string; label: string };
};
export type Project = {
  name: string;
  line: string;
  stack: string[];
  year: number;
  status: Status;
  href?: string;
  filter: Filter;
  featured: boolean;
};
export type HeadlineSegment = { text: string; em?: boolean };
export type LinkItem = { label: string; href: string };

export type ContactIcon = "linkedin" | "github" | "x" | "resume" | "youtube";
export type ContactLink = LinkItem & { icon: ContactIcon };

/** True for a value that is still a [placeholder]. */
export const isPlaceholder = (value: string | undefined) =>
  !value || /^\[.*\]$/.test(value.trim());

const GITHUB = "https://github.com/Mortarion002";
const YOUTUBE = "https://www.youtube.com/@InkRiftTales";
const EMAIL = "resoamankumar@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/aman-kumar-537a73296";
const X = "https://x.com/CloudKnight002";
const RESUME = "/resume.pdf";

export const site = {
  url: "https://amankumar002.vercel.app",
  name: "Aman Kumar",
  jobTitle: "GTM Engineer",
  email: EMAIL,
  github: GITHUB,
  linkedin: LINKEDIN,
  youtube: YOUTUBE,
  x: X,
  resume: RESUME,

  meta: {
    title: "Aman Kumar · GTM Engineer",
    description:
      "GTM engineer building outbound, attribution and AI signal systems for early-stage startups. Based in Kanpur, India, open to remote roles.",
  },

  nav: {
    mark: "AK",
    links: [
      { label: "Work", href: "#work" },
      { label: "Numbers", href: "#numbers" },
      { label: "Projects", href: "#projects" },
      { label: "Contact", href: "#contact" },
    ] satisfies LinkItem[],
    status: "Open to work",
    resume: "Resume",
    menu: "Menu",
    close: "Close",
    menuLabel: "Site menu",
    themeLabel: "Toggle light and dark theme",
    homeLabel: "AK, Aman Kumar, back to top",
    skip: "Skip to content",
  },

  hero: {
    eyebrow: "01 / GTM ENGINEER · KANPUR, INDIA · OPEN TO REMOTE",
    headline: [
      [{ text: "I build the systems" }],
      [{ text: "that " }, { text: "find customers", em: true }, { text: "." }],
    ] satisfies HeadlineSegment[][],
    subline:
      "I work where growth meets AI automation. In 2026 I ran outbound, fixed attribution, wrote SEO content and built signal bots for three early-stage startups.",
    primary: { label: "See my work", href: "#work" },
    secondary: { label: "Email me", href: `mailto:${EMAIL}` },
  },

  feed: {
    title: "SIGNAL FEED",
    year: "2026",
    lines: [
      { time: "MAR", tag: "[n8n]", text: "Built a CX signal monitor overnight, then applied to Elvan" },
      { time: "APR", tag: "[launch]", text: "Elvan went live on Product Hunt, Apr 17" },
      { time: "AUG", tag: "[seo]", text: "Started SEO and AEO content for Sentrup" },
      { time: "NOV", tag: "[youtube]", text: "Started InkRift Tales: 28 AI-made Shorts in a month" },
      { time: "DEC", tag: "[reddit]", text: "Reddit Radar scoring buying signals for Elvan" },
    ] satisfies FeedLine[],
  },

  companies: {
    viewRole: "View role",
    items: [
      {
        id: "elvan",
        name: "Elvan",
        fullName: "Elvan (Starlink Media OPC Pvt. Ltd.)",
        line: "B2B customer feedback platform",
        logo: "/logos/elvan.svg",
      },
      {
        id: "sentrup",
        name: "Sentrup",
        line: "AI customer support SaaS",
        logo: "/logos/sentrup.svg",
        logoAspect: 3.1,
        mark: "/logos/sentrup-mark.svg",
      },
      {
        id: "meet-my-paws",
        name: "Meet My Paws",
        line: "Social app for dog owners, UK",
        logo: "/logos/meet-my-paws.svg",
      },
      {
        id: "landmine-soft",
        name: "Landmine Soft",
        line: "[ONE LINE: what Landmine Soft does]",
        logo: "/logos/landmine-soft.svg",
        logoAspect: 2,
      },
    ] satisfies Company[],
  },

  impact: {
    eyebrow: "02 / IMPACT",
    title: "Proof, in numbers.",
    intro:
      "Figures from my own campaigns and content. Company revenue and signup numbers stay private.",
    stats: [
      { value: "2,000+", label: "contacts in outbound campaigns I built and ran", source: "ELVAN · 2026" },
      {
        value: "8 of 9",
        label: "campaigns had broken UTMs. I traced it and fixed tracking at signup.",
        source: "ELVAN · 2026",
      },
      {
        value: "4.8x",
        label: "more impressions on days we engaged in outbound, versus posting only",
        source: "ELVAN · 2026",
      },
      { value: "#1", label: "in India for \"5-star reviews\", and #2 in the US", source: "ELVAN · 2026" },
      {
        value: "[TRAFFIC FIGURE]",
        label: "daily visits, up from near zero",
        source: "[SOURCE]",
        hidden: true,
      },
    ] satisfies Stat[],
  },

  experience: {
    eyebrow: "03 / EXPERIENCE",
    title: "Where I've worked.",
    roles: [
      {
        companyId: "elvan",
        title: "Growth & GTM Intern",
        dates: "Mar 2026 · Now",
        location: "Remote",
        tags: ["Outbound", "Attribution", "AI automation"],
        summary:
          "Growth for a B2B customer feedback platform: outbound, attribution, content, and the automation behind them.",
        bullets: [
          "Ran outbound end to end: Apollo and Clay sourcing, AI-written first lines, and SmartLeads campaigns across 2,000+ contacts.",
          "Traced zero recorded conversions to malformed UTMs on 8 of 9 campaigns, and fixed tracking at the signup_complete event.",
          "Diagnosed the signup funnel and named the two biggest blockers: Calendly-only CTAs and an empty dashboard after signup.",
          "Built the signal stack: X Agent, Signal Bot dashboard, Reddit Radar, and a Claude Code sales skill pack.",
          "Set up Sanity CMS for the blog, wrote SEO and AEO posts, and ran LinkedIn, X and the Product Hunt launch.",
          "Now working toward first paying customers, prospecting recently funded US startups with LinkedIn Sales Navigator.",
        ],
        tools: [
          "Apollo",
          "Clay",
          "SmartLeads",
          "LinkedIn Sales Navigator",
          "GA4",
          "Google Tag Manager",
          "Search Console",
          "Semrush",
          "Sanity",
          "n8n",
          "Neon Postgres",
          "Gemini API",
          "Python",
          "Next.js",
          "Claude Code",
        ],
      },
      {
        companyId: "sentrup",
        title: "SEO & AI Content Writing Intern",
        dates: "Aug 2026 · Nov 2026",
        location: "Remote",
        tags: ["SEO", "AEO", "Content"],
        summary:
          "SEO and AEO content for an AI customer support SaaS, working directly with the founder.",
        bullets: [
          "Wrote SEO and AEO blog posts, including \"Decagon Alternatives\" and \"7 Zendesk Alternatives for Startups in 2026\". Each title links to its live post: [POST URLS].",
          "Audited the site for SEO issues with PageSpeed Insights, Search Console and GA4.",
          "Ran keyword and competitor research in Semrush, and scraped competitor pages with Apify.",
          "Added internal links and backlinks, and shaped each post so AI answer engines can cite it (GEO and AEO).",
        ],
        tools: ["Semrush", "GA4", "Search Console", "PageSpeed Insights", "Apify"],
      },
      {
        companyId: "meet-my-paws",
        title: "Marketing & Community Growth Intern",
        dates: "Aug 2026 · Nov 2026",
        location: "Remote, UK startup",
        tags: ["Community", "Local growth", "Research"],
        summary: "First US hire for a UK social app for dog owners, focused on New York.",
        bullets: [
          "Wrote a plain-English diagnosis of why social reach wasn't turning into signups.",
          "Mapped Manhattan venues with the Google Places API and designed a QR card for each venue in Canva.",
          "Wrote outreach to vets and pet salons, and did daily community work on Reddit and LinkedIn.",
          "Built a read-only Reddit research monitor across 12 subreddits.",
        ],
        tools: ["Google Places API", "Canva", "Python", "SQLite"],
      },
      {
        companyId: "landmine-soft",
        title: "Software Engineer Intern",
        dates: "Mar 2026 · Apr 2026",
        location: "Remote",
        tags: ["Backend"],
        summary: "Backend engineering on a REST API.",
        bullets: [
          "Built the backend in Django REST Framework: an 11-entity schema, 15+ endpoints, and JWT auth with role-based access.",
        ],
        tools: ["Python", "Django REST Framework", "JWT"],
      },
    ] satisfies Role[],
  },

  cases: {
    eyebrow: "04 / CASE NOTES",
    title: "Three problems, worked through.",
    labels: { problem: "Problem", action: "What I did", result: "Result" },
    items: [
      {
        eyebrow: "ELVAN · 2026",
        title: "Zero conversions was a tracking bug, not a demand problem",
        problem: "Campaigns were getting clicks, but GA4 showed zero conversions.",
        action:
          "Checked every campaign link, found malformed UTMs on 8 of 9 campaigns, and moved conversion tracking to the signup_complete event in the auth flow.",
        result: "Signups now record against the campaign that sent them.",
        stat: { value: "8 of 9", label: "campaigns fixed" },
      },
      {
        eyebrow: "ELVAN · 2026",
        title: "Finding the leak in a signup funnel",
        problem: "People signed up, but almost nobody started using the product.",
        action:
          "Walked the funnel from first click to first login and listed every point where people stopped.",
        result:
          "Two blockers named for the founders: CTAs that only offered a Calendly call, and an empty dashboard after signup.",
        stat: { value: "2", label: "blockers found and handed to the founders" },
      },
      {
        eyebrow: "ELVAN · 2026",
        title: "A Reddit radar that never posts",
        problem: "Buying-intent threads on Reddit were found late or missed.",
        action:
          "Built Reddit Radar. It reads F5Bot alerts over IMAP, scores each lead, stores it in SQLite, sends a Telegram alert, and drafts a reply with Claude Code for a person to review.",
        result: "[RESULT, for example leads flagged per week]",
        stat: { value: "[NUMBER]", label: "[LABEL]" },
      },
    ] satisfies CaseNote[],
  },

  projects: {
    eyebrow: "05 / PROJECTS",
    title: "Things I've shipped.",
    filterLabel: "Filter projects",
    filters: [
      { id: "all", label: "All" },
      { id: "gtm", label: "GTM & AI" },
      { id: "web", label: "Web & product" },
      { id: "content", label: "Content" },
      { id: "earlier", label: "Earlier" },
    ] as { id: "all" | Filter; label: string }[],
    featuredCount: 8,
    showAll: (n: number) => `Show all ${n} projects`,
    showFewer: "Show fewer",
    statusLabels: {
      live: "LIVE",
      active: "ACTIVE",
      code: "CODE",
      demo: "DEMO DATA",
      takehome: "TAKE-HOME",
      private: "PRIVATE",
      archive: "ARCHIVE",
    } satisfies Record<Status, string>,
    items: [
      {
        name: "Reddit Radar",
        line: "Finds buying signals on Reddit, scores them and drafts replies for a person to send",
        stack: ["Python", "SQLite"],
        year: 2026,
        status: "active",
        href: `${GITHUB}/Reddit-Radar`,
        filter: "gtm",
        featured: true,
      },
      {
        name: "Elvan Signal Dashboard",
        line: "One screen for Reddit, X, HN and Product Hunt signals plus campaign clicks",
        stack: ["Next.js", "Neon"],
        year: 2026,
        status: "live",
        href: "https://elvan-dashboard.vercel.app",
        filter: "gtm",
        featured: true,
      },
      {
        name: "Elvan X Agent",
        line: "Scans four communities, ranks conversations and sends a Telegram digest",
        stack: ["Python", "Gemini"],
        year: 2026,
        status: "code",
        href: `${GITHUB}/Auto_Bot`,
        filter: "gtm",
        featured: true,
      },
      {
        name: "CalcBody",
        line: "Seven health calculators and a blog, built to rank in search and AI answers",
        stack: ["Next.js", "MDX"],
        year: 2026,
        status: "live",
        href: "https://calcbody.vercel.app",
        filter: "web",
        featured: true,
      },
      {
        name: "CX Community Signal Monitor",
        line: "Classifies customer-experience pain points from Reddit. Built overnight before applying to Elvan.",
        stack: ["n8n", "GPT-4o mini"],
        year: 2026,
        status: "code",
        href: `${GITHUB}/CX-Community-Signal-Monitor`,
        filter: "gtm",
        featured: true,
      },
      {
        name: "InkRift Tales",
        line: "YouTube channel where every video and voiceover is AI-made",
        stack: ["AI video", "AI voice"],
        year: 2026,
        status: "active",
        href: YOUTUBE,
        filter: "content",
        featured: true,
      },
      {
        name: "SuperDocs GTM take-home",
        line: "Outbound pipeline, Spain market study and a playbook checker on SuperDocs' API",
        stack: ["Python", "REST API"],
        year: 2026,
        status: "takehome",
        filter: "gtm",
        featured: true,
      },
      {
        name: "Crypto Pulse",
        line: "Crypto market sentiment from live Binance data",
        stack: ["Next.js", "Zustand"],
        year: 2026,
        status: "live",
        href: "https://crypto-pulse-red.vercel.app",
        filter: "web",
        featured: true,
      },
      {
        name: "n8n Lead Research Agent",
        line: "9-node workflow that researches leads with Exa.ai and Gemini, delivered to Gmail and Notion",
        stack: ["n8n", "Exa.ai"],
        year: 2026,
        status: "code",
        href: `${GITHUB}/n8n-lead-research-agent`,
        filter: "gtm",
        featured: false,
      },
      {
        name: "Claude Code sales skill pack",
        line: "Slash commands for account research and outreach drafts",
        stack: ["Claude Code"],
        year: 2026,
        status: "code",
        href: "[REPO URL]",
        filter: "gtm",
        featured: false,
      },
      {
        name: "MMP Reddit Research Monitor",
        line: "Read-only monitor over 12 subreddits with lead scoring and dated reports",
        stack: ["Python", "SQLite"],
        year: 2026,
        status: "code",
        href: `${GITHUB}/mmp-reddit-monitor`,
        filter: "gtm",
        featured: false,
      },
      {
        name: "Quill",
        line: "Block editor with sign-in and cloud storage",
        stack: ["TipTap", "Supabase"],
        year: 2026,
        status: "live",
        href: "https://quill-tau-eight.vercel.app",
        filter: "web",
        featured: false,
      },
      {
        name: "AIOps Command",
        line: "Dashboard for monitoring AI operations",
        stack: ["Next.js"],
        year: 2026,
        status: "demo",
        href: "https://ai-dashboard-phi-henna.vercel.app",
        filter: "web",
        featured: false,
      },
      {
        name: "AI Review Analytics Dashboard",
        line: "Review analytics with rule-based and Gemini sentiment",
        stack: ["Next.js", "Neon"],
        year: 2026,
        status: "code",
        href: `${GITHUB}/Review-Dashboard-Internship`,
        filter: "web",
        featured: false,
      },
      {
        name: "Slite MCP server",
        line: "MCP server and onboarding bot on Slite's API, built as proof of work",
        stack: ["FastMCP", "Next.js"],
        year: 2026,
        status: "code",
        href: `${GITHUB}/slite-mcp`,
        filter: "web",
        featured: false,
      },
      {
        name: "MCP Database Server",
        line: "MCP server that lets an AI client query a database",
        stack: ["MCP", "Python"],
        year: 2026,
        status: "code",
        href: `${GITHUB}/mcp_database`,
        filter: "web",
        featured: false,
      },
      {
        name: "PulseAIR",
        line: "Scroll-driven product landing page",
        stack: ["Next.js", "Framer Motion"],
        year: 2026,
        status: "code",
        href: `${GITHUB}/PulseAIR`,
        filter: "web",
        featured: false,
      },
      {
        name: "Zephyr",
        line: "Weather app",
        stack: ["Flutter", "Riverpod"],
        year: 2026,
        status: "code",
        href: `${GITHUB}/Zephyr`,
        filter: "web",
        featured: false,
      },
      {
        name: "Aura",
        line: "Clock, world clock, weather and timer app",
        stack: ["Flutter"],
        year: 2026,
        status: "code",
        href: `${GITHUB}/Aura`,
        filter: "web",
        featured: false,
      },
      {
        name: "Production RAG",
        line: "Self-correcting agentic RAG pipeline",
        stack: ["LangGraph", "FastAPI"],
        year: 2025,
        status: "archive",
        href: `${GITHUB}/Production-rag`,
        filter: "earlier",
        featured: false,
      },
      {
        name: "Gig Marketplace",
        line: "Distributed gig marketplace",
        stack: ["Node.js", "Redis"],
        year: 2025,
        status: "archive",
        href: `${GITHUB}/Gig-Marketplace`,
        filter: "earlier",
        featured: false,
      },
    ] satisfies Project[],
  },

  toolkit: {
    eyebrow: "06 / TOOLKIT",
    title: "What I work with.",
    groups: [
      {
        title: "GTM and growth",
        tools: [
          "Apollo",
          "Clay",
          "SmartLeads",
          "LinkedIn Sales Navigator",
          "GA4",
          "Google Tag Manager",
          "Search Console",
          "Semrush",
          "PageSpeed Insights",
          "Sanity CMS",
          "Canva",
        ],
      },
      {
        title: "Automation and AI",
        tools: [
          "Python",
          "n8n",
          "Claude Code",
          "Gemini API",
          "OpenAI API",
          "Apify",
          "Exa.ai",
          "MCP",
          "LangGraph",
          "Telegram bots",
        ],
      },
      {
        title: "Engineering",
        tools: [
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "Neon Postgres",
          "Supabase",
          "SQLite",
          "FastAPI",
          "Django REST Framework",
          "Flutter",
          "Vercel",
        ],
      },
    ],
  },

  about: {
    eyebrow: "07 / ABOUT",
    title: "The short version.",
    paragraphs: [
      "I'm a final-year B.Tech student in Computer Science (IoT) at PSIT Kanpur, graduating in 2027. I learn by building: most of this page started as an experiment I shipped to see if it worked.",
      "My work sits between engineering and growth. I write the code behind outbound, attribution and signal systems, and I judge it by whether it brings in customers.",
      "I'm looking for GTM Engineer, RevOps and Growth roles at early-stage startups, remote anywhere or on-site in India.",
    ],
    inkrift: {
      eyebrow: "SIDE PROJECT · YOUTUBE",
      name: "InkRift Tales",
      line: "A channel I started in November 2026. Every video and voiceover is AI-made.",
      stats: [
        { value: "28", label: "Shorts" },
        { value: "150+", label: "watch hours" },
        { value: "40", label: "subscribers" },
      ],
      asOf: "AS OF DEC 11, 2026",
      link: { label: "Watch on YouTube", href: YOUTUBE },
    },
  },

  contact: {
    eyebrow: "08 / CONTACT",
    line: [
      { text: "Hiring for GTM or growth? " },
      { text: "Let's talk.", em: true },
    ] satisfies HeadlineSegment[],
    email: EMAIL,
    links: [
      { label: "LinkedIn", href: LINKEDIN, icon: "linkedin" },
      { label: "GitHub", href: GITHUB, icon: "github" },
      { label: "X", href: X, icon: "x" },
      { label: "Resume", href: RESUME, icon: "resume" },
      { label: "YouTube", href: YOUTUBE, icon: "youtube" },
    ] satisfies ContactLink[],
  },

  footer: {
    left: "© 2026 Aman Kumar · Built with Next.js",
    city: "Kanpur",
    zone: "IST",
    timeZone: "Asia/Kolkata",
  },
};

export type Site = typeof site;
