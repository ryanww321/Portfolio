import type { Fact, ProjectId, WorkRow } from "@/lib/types";

export type WorkExperience = {
  company: string;
  slug: string;
  role: string;
  startDate: string;
  endDate: string;
  /** One line for the home page's experience list. */
  summary: string;
  /** What the company is, under the page title. */
  description: string;
  facts?: Fact[];
  /** Projects shown with their drawing at the top of the page. */
  projectIds?: ProjectId[];
  rows: WorkRow[];
  tools: string[];
};

export const workExperience: WorkExperience[] = [
  {
    company: "JC Davis Power",
    slug: "jc-davis-power",
    role: "Solutions Engineer",
    startDate: "Oct 2026",
    endDate: "now",
    summary: "Salesforce for a temporary power, climate control and tower lighting company.",
    description: "I build and release Salesforce for a company that supplies temporary power, climate control and tower lighting.",
    projectIds: ["purchase-orders", "ai-delivery"],
    rows: [
      {
        title: "Staged release",
        text: "I released purchase order tracking in stages and held back user access until the data was checked.",
      },
      { title: "Reports", text: "I added purchase orders to 23 shared reports, from build to Production in one day." },
      {
        title: "Production fixes",
        text: "I take issues from root cause to release. Two examples are install PDFs that printed without their details, and a user who had lost delete access.",
      },
    ],
    tools: ["Salesforce", "Flow", "Validation rules", "Permission sets", "Reports", "Gearset", "Python (data loads)", "Claude Code"],
  },
  {
    company: "Protopixel",
    slug: "protopixel",
    role: "Freelance Developer, SwiftPass",
    startDate: "Mar 2026",
    endDate: "Oct 2026",
    summary: "A passport and visa portal in Next.js, TypeScript and Supabase.",
    description: "SwiftPass is a passport and visa portal for travelers, partner businesses and the staff who review their documents.",
    facts: [
      { value: "10", label: "features and fixes scoped and shipped" },
      { value: "8 months", label: "freelance, March to October 2026" },
    ],
    rows: [
      {
        title: "How I worked",
        text: "I wrote Linear specs with reproduction steps and acceptance criteria for most changes, drove the implementation through Claude Code and Codex, and tested before the project architect's review and merge.",
      },
      { title: "Duplicate applications", text: "I closed a race condition that could create the same application twice, using a PostgreSQL partial unique index." },
      {
        title: "Document access",
        text: "I fixed downloads for full admins on files tied to old profile paths and kept the access checks for every other role. The regression tests failed before the fix and pass after it. I also fixed a path validation defect in Supabase Storage.",
      },
      {
        title: "Lists and filters",
        text: "I implemented paginated queries that respect each user's permissions for the applications and team views, plus advanced and saved filters, and opened them for review.",
      },
    ],
    tools: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Linear", "Claude Code", "Codex", "Docker (local development)"],
  },
  {
    company: "CGI",
    slug: "cgi",
    role: "Senior Salesforce Consultant",
    startDate: "Jun 2021",
    endDate: "Feb 2026",
    summary: "State programs in Texas, Virginia, Ohio and Massachusetts, plus CGI's own case management product.",
    description: "CGI is a global IT and business consulting firm. I worked on state programs and on CGI's own Salesforce product.",
    projectIds: ["texas", "virginia", "ohio"],
    rows: [
      {
        title: "Massachusetts education",
        text: "I joined the Executive Office of Education's project partway through and owned the Salesforce data architecture for its education workflows. I also built Omnistudio solutions and managed deployments with Copado.",
      },
      {
        title: "CGI Transcend",
        text: "Transcend is CGI's Salesforce case management product. I owned the data architecture for its child support version, extended the Omnistudio layer so states could configure it, helped design role-based access, and built AppExchange packages for reuse.",
      },
      {
        title: "Ohio developmental disabilities",
        text: "I continued the program I had joined at its start with Sense Corp. I helped establish its Salesforce platform, including guided Omnistudio flows for waiver programs serving up to 90k people. I was then one of two people chosen to move it into Managed Services and production support.",
      },
    ],
    tools: ["Salesforce", "Omnistudio", "Experience Cloud", "Flow", "Copado", "Azure DevOps"],
  },
  {
    company: "Sense Corp",
    slug: "sense-corp",
    role: "Salesforce Consultant",
    startDate: "Apr 2020",
    endDate: "Jun 2021",
    summary: "State programs in Ohio and Oklahoma. CGI acquired the company.",
    description: "Sense Corp was a consulting firm that CGI acquired in 2021. This is where I started in Salesforce.",
    rows: [
      {
        title: "Ohio developmental disabilities",
        text: "I joined this implementation at its start in August 2020 and turned program requirements into user stories and Salesforce configuration. The work continued after CGI acquired Sense Corp.",
      },
      {
        title: "Oklahoma adult protective services",
        text: "As a Salesforce Technical Analyst I supported the data architecture, security setup, releases and testing for the state's Department of Human Services.",
      },
      { title: "Leadership reporting", text: "I built reports and dashboards that showed leadership its key performance indicators." },
    ],
    tools: ["Salesforce", "Flow", "Reports", "Dashboards", "Agile"],
  },
  {
    company: "Dealer.com",
    slug: "dealer-com",
    role: "Implementation Project Lead",
    startDate: "Oct 2014",
    endDate: "Dec 2019",
    summary: "About 300 dealership websites, with 20 to 30 accounts assigned at a time and a team of up to 10 contractors.",
    description: "Dealer.com, part of Cox Automotive, builds websites and digital marketing for car dealerships.",
    facts: [
      { value: "About 300", label: "website implementations over five years" },
      { value: "20 to 30", label: "accounts assigned at a time" },
      { value: "Up to 10", label: "contractors on my team" },
    ],
    rows: [
      { title: "Launches", text: "Active builds ran 60 to 90 days, and I coordinated launches so dealers had zero downtime." },
      {
        title: "Ford upgrade",
        text: "I led the Ford Elite Plus and Ford OEM Retail platform upgrade for a top-ranked global dealership through go-live.",
      },
      { title: "Team", text: "I managed up to 10 contractors across dealer migrations running at the same time." },
    ],
    tools: ["Implementation", "Data migration", "Client delivery", "QA", "Launch planning"],
  },
];

export function getWorkExperience(slug: string) {
  return workExperience.find((item) => item.slug === slug);
}
