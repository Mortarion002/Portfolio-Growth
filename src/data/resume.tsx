import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import type { ReactNode } from "react";

// All site content lives in this file. Components only render what is here.
// House style for copy: no em dashes, only numbers that are cleared to publish.

export type ProjectCategory = "automation" | "web";
export type ProjectStatus = "Live" | "Active" | "Shipped" | "Older";

type Link = { type: string; href: string; icon: ReactNode };

export type Project = {
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  year: string;
  description: string;
  technologies: string[];
  links: Link[];
};

export type WorkExperience = {
  company: string;
  href: string;
  title: string;
  logoUrl: string;
  start: string;
  end: string;
  highlights: string[];
};

const GITHUB = "https://github.com/Mortarion002";

const source = (repo: string): Link => ({
  type: "Source",
  href: `${GITHUB}/${repo}`,
  icon: <Icons.github className="size-3" />,
});

const live = (href: string): Link => ({
  type: "Live",
  href,
  icon: <Icons.globe className="size-3" />,
});

export const DATA = {
  name: "Aman Kumar",
  initials: "AK",
  url: "https://amankumar002.vercel.app",
  location: "India",
  locationLink: "https://www.google.com/maps/place/India",
  description: "GTM engineer who builds AI automation.",
  summary:
    "I work on go-to-market and growth: outbound, attribution, SEO and AEO, and launches. When a growth task repeats, I automate it, from lead research agents and Reddit signal monitors to the dashboards a team actually checks. Right now I'm the Growth & GTM Intern at Elvan.",
  avatarUrl: "/me.png",

  // Headline numbers. Only figures that have been cleared to share publicly.
  impact: [
    {
      value: "4.8x",
      label: "impressions on outbound-engagement days",
      context: "Elvan",
    },
    {
      value: "~12x",
      label: "followers on outbound-engagement days",
      context: "Elvan",
    },
    {
      value: "#1",
      label: "in India for \"5-star reviews\"",
      context: "Elvan blog",
    },
    {
      value: "#2",
      label: "in the US for \"5-star reviews\"",
      context: "Elvan blog",
    },
  ],

  work: [
    {
      company: "Elvan",
      href: "https://www.elvan.ai",
      title: "Growth & GTM Intern",
      logoUrl: "/logos/elvan.png",
      start: "Mar 2026",
      end: "Present",
      highlights: [
        "Ran outbound in Apollo and SmartLeads across 2,000+ contacts.",
        "Fixed UTM tagging on 8 of 9 campaigns.",
        "Built the Sanity blog and the SEO and AEO work behind it.",
        "Worked on the Product Hunt launch on Apr 17, 2026.",
        "Outbound-engagement days brought 4.8x impressions and ~12x followers.",
        "Ranked #1 in India and #2 in the US for \"5-star reviews\".",
      ],
    },
    {
      company: "Sentrup",
      href: "",
      title: "SEO & AI Content Writing Intern",
      logoUrl: "",
      start: "Aug 2026",
      end: "Nov 2026",
      highlights: [
        "Wrote SEO and AEO blog posts, with internal links and backlinks, shaped for AI search (GEO and AEO).",
        "Audited the site for SEO issues using Semrush, GA4, Search Console and PageSpeed Insights.",
        "Ran keyword and competitor research, scraping competitor pages with Apify.",
      ],
    },
    {
      company: "Meet My Paws",
      href: "",
      title: "US Growth Intern",
      logoUrl: "",
      start: "Aug 2026",
      end: "Nov 2026",
      highlights: [
        "Built mmp-reddit-monitor, a read-only Reddit research tool for US growth research.",
      ],
    },
  ] as WorkExperience[],

  caseStudies: [
    {
      title: "SuperDocs take-home",
      subtitle: "GTM / Growth Engineer, Round 2",
      date: "Aug 2026",
      description:
        "Take-home for SuperDocs, a document editor that works like a coding agent for documents. The brief: use the product on real work, then build a growth machine around it.",
      href: "",
    },
  ],

  projects: [
    // AI automation
    {
      title: "Reddit-Radar",
      category: "automation",
      status: "Active",
      year: "2026",
      description: "Reddit buying-signal monitor for Elvan.",
      technologies: ["Python", "Reddit"],
      links: [source("Reddit-Radar")],
    },
    {
      title: "Elvan-Dashboard",
      category: "automation",
      status: "Live",
      year: "2026",
      description:
        "One observability and intelligence layer across several production AI systems.",
      technologies: ["Next.js", "TypeScript", "Neon", "Vercel"],
      links: [live("https://elvan-dashboard.vercel.app"), source("Elvan-Dashboard")],
    },
    {
      title: "Auto_Bot (X Agent)",
      category: "automation",
      status: "Shipped",
      year: "2026",
      description:
        "Automated social-intelligence and publishing system for Elvan on X.",
      technologies: ["Python", "Gemini API", "Neon"],
      links: [source("Auto_Bot")],
    },
    {
      title: "CX-Community-Signal-Monitor",
      category: "automation",
      status: "Shipped",
      year: "2026",
      description:
        "Tracks NPS and CSAT pain points in SaaS and customer success communities every 6 hours and pipes enriched signals into a Notion CRM.",
      technologies: ["n8n", "JavaScript", "Notion"],
      links: [source("CX-Community-Signal-Monitor")],
    },
    {
      title: "n8n-lead-research-agent",
      category: "automation",
      status: "Shipped",
      year: "2026",
      description:
        "Drop in a company name and get a full prospect brief in your inbox, logged to a Notion CRM.",
      technologies: ["n8n", "Docker", "Notion"],
      links: [source("n8n-lead-research-agent")],
    },
    {
      title: "mmp-reddit-monitor",
      category: "automation",
      status: "Shipped",
      year: "2026",
      description:
        "Local, read-only Reddit research tool for Meet My Paws. Scores posts for relevance and writes a Markdown digest. A discovery tool, not an engagement bot.",
      technologies: ["Python", "Reddit"],
      links: [source("mmp-reddit-monitor")],
    },
    {
      title: "slite-mcp",
      category: "automation",
      status: "Shipped",
      year: "2026",
      description:
        "FastMCP server that audits a Slite workspace for knowledge health issues and writes the report back into Slite. Runs inside Claude Code.",
      technologies: ["Python", "MCP", "Claude Code"],
      links: [source("slite-mcp")],
    },

    // Web builds
    {
      title: "CalcBody",
      category: "web",
      status: "Live",
      year: "2026",
      description:
        "Seven free fitness and health calculators (BMI, TDEE, macros, body fat and more). Each one names its formula and shows the working.",
      technologies: ["Vercel"],
      links: [live("https://calcbody.vercel.app")],
    },
    {
      title: "Crypto Pulse",
      category: "web",
      status: "Live",
      year: "2026",
      description:
        "Real-time crypto sentiment dashboard on Binance's public API, with interactive charts and a persistent watchlist.",
      technologies: ["Next.js", "TypeScript", "Tailwind", "Supabase"],
      links: [live("https://crypto-pulse-red.vercel.app"), source("Crypto-Pulse")],
    },
    {
      title: "Quill",
      category: "web",
      status: "Live",
      year: "2026",
      description:
        "Local-first writing app that works fully offline and syncs to the cloud when you sign in.",
      technologies: ["Next.js", "TypeScript", "Tailwind", "Supabase"],
      links: [live("https://quill-tau-eight.vercel.app"), source("Quill")],
    },
    {
      title: "Review-Dashboard-Internship",
      category: "web",
      status: "Live",
      year: "2026",
      description:
        "AI review analytics dashboard that helps ecommerce brands make sense of large volumes of customer reviews.",
      technologies: ["Next.js", "Gemini API", "Neon", "Tailwind"],
      links: [
        live("https://review-dashboard-nine.vercel.app"),
        source("Review-Dashboard-Internship"),
      ],
    },

    // Older work
    {
      title: "Production-rag",
      category: "automation",
      status: "Older",
      year: "2025",
      description:
        "Self-correcting RAG system with a retrieve, grade, generate loop, hallucination checks and query rewriting.",
      technologies: ["LangGraph", "LangSmith", "FastAPI", "Qdrant"],
      links: [source("Production-rag")],
    },
    {
      title: "Gig-Marketplace",
      category: "web",
      status: "Older",
      year: "2025",
      description:
        "Gig marketplace that matches customers with nearby providers in real time using Redis geo routing, WebSockets and OpenStreetMap.",
      technologies: ["Next.js", "React Native", "Node.js", "Redis", "PostgreSQL"],
      links: [source("Gig-Marketplace")],
    },
  ] as Project[],

  content: [
    {
      title: "InkRift Tales",
      platform: "YouTube",
      description:
        "Story channel, about a month old: 28 videos, 150+ hours of watch time, 40 subscribers.",
      href: "https://www.youtube.com/@InkRiftTales",
    },
  ],

  skills: [
    {
      group: "Outbound",
      items: ["Apollo", "SmartLeads", "Clay", "Sales Navigator"],
    },
    {
      group: "Analytics, SEO & content",
      items: [
        "GA4",
        "Google Tag Manager",
        "Search Console",
        "Google Ads",
        "Semrush",
        "PageSpeed Insights",
        "Sanity",
      ],
    },
    {
      group: "Automation & AI",
      items: ["n8n", "Apify", "Python", "Gemini API", "Claude Code", "MCP"],
    },
    {
      group: "Web",
      items: ["Next.js", "TypeScript", "Tailwind", "Neon", "Supabase", "Vercel"],
    },
  ],

  education: [
    {
      school: "Pranveer Singh Institute of Technology, Kanpur",
      href: "https://psit.ac.in",
      degree: "B.Tech, Computer Science",
      logoUrl: "/psit.png",
      start: "2023",
      end: "2027",
    },
  ],

  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],

  contact: {
    email: "resoamankumar@gmail.com",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: GITHUB,
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/aman-kumar-537a73296/",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/CloudKnight002",
        icon: Icons.x,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:resoamankumar@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },
} as const;
