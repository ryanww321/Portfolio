import type { Fact, Project, ProjectId, WorkRow } from "@/lib/types";

/** The home page's work list, most recent first. */
export const projects: Project[] = [
  {
    id: "purchase-orders",
    context: "JC Davis Power, since October 2026",
    title: "Customer purchase order tracking",
    summary:
      "I designed, built and released it in Salesforce. Balances update from invoices, and several hundred jobs were linked to existing orders in Production with no failed rows.",
    reason: "Balances update themselves from invoices, and existing orders moved over with no failed rows.",
    drawing: "purchase-orders",
    href: "/work/jc-davis-power#purchase-orders",
  },
  {
    id: "ai-delivery",
    context: "JC Davis Power, since October 2026",
    title: "AI-assisted delivery with a human gate",
    summary:
      "I set guardrails for Claude Code across our Salesforce environments. Every Production deploy gets an AI review and a person's approval first.",
    reason: "Guardrails for Claude Code, with an AI review and a person approving each Production deploy.",
    drawing: "ai-delivery",
    href: "/work/jc-davis-power#ai-delivery",
  },
  {
    id: "swiftpass",
    context: "SwiftPass, freelance, March to October 2026",
    title: "A customer portal in Next.js and Supabase",
    summary:
      "I shipped 10 features and fixes on a passport and visa portal, built with Claude Code and Codex. The project architect reviewed and merged each one.",
    reason: "10 features and fixes, each reviewed and merged by the project architect.",
    drawing: "swiftpass",
    href: "/work/protopixel",
  },
  {
    id: "texas",
    context: "CGI, for the Texas licensing department",
    title: "Guided applications and portals",
    summary:
      "As Omnistudio Solution Architect, I designed the application and registration journeys for a new licensing system, and gave the opening demo to about 150 stakeholders. It started going live in February 2026.",
    reason: "Omnistudio Solution Architect and one of three Scrum Leads on a system now going live.",
    drawing: "texas",
    href: "/work/texas-licensing",
  },
  {
    id: "virginia",
    context: "CGI, for Virginia child support",
    title: "A replacement for a 29-year-old mainframe",
    summary:
      "I owned the data architecture and built guided forms and self-service components. The state and CGI ended the project in late 2025, before launch.",
    reason: "I owned the data architecture and built the guided forms. The project ended before launch.",
    drawing: "virginia",
    href: "/work/virginia-child-support",
  },
  {
    id: "ohio",
    context: "CGI, for the Ohio Department of Development",
    title: "Several legacy systems into one",
    summary:
      "I joined mid-project, then designed and owned the data architecture for the single Salesforce instance that replaced several older grants systems.",
    reason: "I designed and owned the data architecture for the single Salesforce instance.",
    drawing: "ohio",
    href: "/work/ohio-systems",
  },
];

export function getProject(id: ProjectId) {
  const project = projects.find((item) => item.id === id);

  if (!project) {
    throw new Error(`Unknown project: ${id}`);
  }

  return project;
}

/** The numbers under the guided flow on the home page, most recent first. */
export const homeFacts: Fact[] = [
  { value: "23", label: "shared reports updated and released in one day at JC Davis Power" },
  { value: "10", label: "features and fixes shipped on SwiftPass in Next.js and Supabase" },
  { value: "30+", label: "complex defects worked through in testing on the Texas licensing system" },
  { value: "About 300", label: "website implementations over five years at Dealer.com" },
];

export type CaseStudy = {
  slug: string;
  projectId: ProjectId;
  title: string;
  intro: string;
  /** For search results and shared links. */
  description: string;
  facts: Fact[];
  problem: string[];
  rows: WorkRow[];
  outcome?: {
    title: string;
    text: string;
    link?: { href: string; label: string };
  };
  emailSubject: string;
};

/** Projects with a page of their own. The others are told on their employer's page in data/workExperience.ts. */
export const caseStudies: CaseStudy[] = [
  {
    slug: "texas-licensing",
    projectId: "texas",
    title: "Guided applications and portals",
    intro:
      "At CGI I was Omnistudio Solution Architect, and one of three Scrum Leads, on a new licensing system for the Texas Department of Licensing and Regulation.",
    description:
      "How Ryan Whitcomb designed guided Omnistudio applications and registration for the Texas Department of Licensing and Regulation's new licensing system.",
    facts: [
      { value: "Up to 960k", label: "licenses the department issues a year" },
      { value: "30+", label: "complex defects worked through in testing" },
      { value: "About 150", label: "stakeholders at the opening demo" },
      { value: "6 months", label: "on the project, August 2025 to January 2026" },
    ],
    problem: [
      "The department ran 41 license programs on nine separate systems and wanted one in their place.",
      "People had to be able to register, apply and renew online, and end up in the right place whichever license they came for.",
    ],
    rows: [
      { title: "Applications and renewals", text: "I designed the guided Omnistudio journeys for new applications and for renewals." },
      { title: "Entry and registration", text: "I designed the metadata-driven entry journey, how people register on the Experience Cloud site, and where they go after they log in." },
      { title: "Opening demo", text: "I presented the opening Roadshow demo to about 150 stakeholders." },
      {
        title: "Stabilization",
        text: "During user testing, sprint work paused so the team could clear defects. The three Scrum Leads ran that phase together, coordinating five or more engineers. I fixed defects myself, including the hardest Omniscript ones. Critical and high-severity defects cleared, and testing resumed on schedule.",
      },
    ],
    outcome: {
      title: "Where it stands",
      text: "The first license programs went live in February 2026, just after I finished. The department is moving the rest over in stages.",
      link: { href: "https://www.tdlr.texas.gov/core-info.htm", label: "See which programs are live" },
    },
    emailSubject: "Your guided applications work",
  },
  {
    slug: "virginia-child-support",
    projectId: "virginia",
    title: "A replacement for a 29-year-old mainframe",
    intro:
      "At CGI I joined Virginia's child support modernization from the start and owned the data architecture of the Salesforce platform meant to replace the mainframe.",
    description:
      "Ryan Whitcomb's work on the data architecture, guided forms and self-service portal for Virginia's child support modernization, and how the project ended.",
    facts: [
      { value: "29 years", label: "the age of the mainframe when the project began" },
      { value: "Up to 275k", label: "child support cases a year for the platform to handle" },
      { value: "16 months", label: "on the project, January 2024 to April 2025" },
    ],
    problem: [
      "Virginia runs child support on a mainframe that was 29 years old when the project began. CGI's job was to replace it with a Salesforce platform that could be federally certified.",
      "Two groups had to work from the same data: caseworkers in an internal system, and the public in a self-service portal.",
    ],
    rows: [
      { title: "Data architecture", text: "I designed and owned it." },
      { title: "Guided intake", text: "I built the guided forms in Omnistudio, so a long intake is asked one step at a time." },
      { title: "Self-service", text: "I built custom Experience Cloud components for the public portal." },
      { title: "Access", text: "I helped design the role-based access that protects personal data across the portal and the internal system." },
      { title: "Releases", text: "I supported CI/CD through Copado." },
      { title: "Sign-off", text: "I worked with Virginia's stakeholders daily and demoed finished user stories to them for approval." },
    ],
    outcome: {
      title: "How it ended",
      text: "The state and CGI agreed to end the project in late 2025, before the system launched. I had moved to my next project that April.",
    },
    emailSubject: "Your work on replacing an old system",
  },
  {
    slug: "ohio-systems",
    projectId: "ohio",
    title: "Several legacy systems into one",
    intro:
      "At CGI I joined the Ohio Department of Development's consolidation mid-project, then designed and owned the data architecture of the Salesforce instance it moved to.",
    description:
      "How Ryan Whitcomb designed the data architecture that brought several legacy grants systems into one Salesforce instance for the Ohio Department of Development.",
    facts: [
      { value: "One", label: "Salesforce instance in place of several legacy systems" },
      { value: "12 months", label: "on the project, June 2022 to May 2023" },
    ],
    problem: [
      "The department managed its grants across several legacy systems. The project brought them into one Salesforce Public Sector Solutions instance, so the data would be consistent.",
      "The build was already under way when I joined, so I had to understand it before I changed it.",
    ],
    rows: [
      { title: "Data architecture", text: "I designed and owned the custom objects, fields, validation rules and page layouts behind the grant workflows." },
      { title: "Guided grant intake", text: "I built the Flexcards, Omniscripts, Data Mappers and Integration Procedures that automated grant intake, processing and management." },
      { title: "Access", text: "I maintained and extended the profiles, roles and sharing rules for internal teams and stakeholders." },
      { title: "Releases", text: "I supported release management and testing during active development." },
    ],
    emailSubject: "Your work on turning several systems into one",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((item) => item.slug === slug);
}
