/**
 * Single source of truth for everything about Hemant.
 *
 * Pages and components render whatever this file provides — updating your
 * bio, adding a job, or changing a link never requires touching a component.
 */

export const site = {
  name: "Hemant Singh Sisodiya",
  role: "Backend Software Engineer",
  url: "https://hemantsinghsisodiya.com",
  description:
    "Backend software engineer at Keychain building AI agent orchestration, developer platforms and distributed services.",
  locale: "en_US",
} as const;

export const socials = {
  email: "contacthemant108@gmail.com",
  github: "https://github.com/HEMANTSISODIYA11",
  linkedin: "https://www.linkedin.com/in/hemant-singh-sisodiya-a202a0207/",
  // Add later: youtube, x/twitter — Contact and Footer pick these up automatically.
} as const;

export const hero = {
  headline: "I build backend systems that run workflows.",
  intro:
    "At Keychain, I build software that engineers use to ship software. My agent orchestration platform runs 30+ engineering workflows, from implementing features to fixing bugs. Previously, I built financial onboarding systems at Navi.",
  /** The signature "readout strip" — monitoring-style stats about a career. */
  readout: [
    { label: "shipping since", value: "2023" },
    { label: "logins sustained", value: "450K/min" },
    { label: "agent workflows", value: "30+" },
    { label: "daily onboardings", value: "150K+" },
  ],
} as const;

export interface Experience {
  company: string;
  role: string;
  start: string; // "Aug 2025"
  end: string | null; // null = present
  summary: string;
  highlights: string[];
}

export const experience: Experience[] = [
  {
    company: "Keychain",
    role: "Software Development Engineer II",
    start: "Aug 2025",
    end: null,
    summary:
      "Backend engineering on the platform team. I build agent workflows and the services developers use to manage applications and data.",
    highlights: [
      "Built a configurable agent orchestration platform supporting 30+ workflows, including feature implementation and bug fixes. Integrated OpenCode for execution and evaluated prompts with an LLM judge.",
      "Led the migration from Algolia to Typesense, saving $40,000 per year while maintaining low-latency search.",
      "Built an incident responder that investigates Sentry and PagerDuty alerts, recommends fixes and opens pull requests.",
      "Designed a self-hosted data-migration platform on PeerDB, replacing AWS DMS for PostgreSQL replication with DDL sync — 40% lower sync latency and $4,000 saved per month.",
      "Led development of the internal developer platform: onboarding/offboarding, app config management, database sync pipelines, and JIT database access — contributing to SOC 2 compliance.",
      "Built a rate-limiting service on Envoy Gateway with configurable per-route limits.",
      "Built a CDC pipeline (self-hosted PeerDB + custom SNS connector) enabling selective reindexing and intelligent cache invalidation.",
      "Integrated FingerprintJS with Cloudflare to auto-block malicious IPs, sharply reducing scraping and abusive traffic.",
    ],
  },
  {
    company: "Navi Technologies",
    role: "Software Development Engineer II",
    start: "Jul 2023",
    end: "Aug 2025",
    summary:
      "Core platform work behind the Navi app — login, orchestration, server-driven UI, and PII security at scale.",
    highlights: [
      "Maintained Navi's complete login system — 450K login requests/min, securely authenticating 1.4M requests/min across services.",
      "Built a low-code orchestration framework powering 16 user journeys and 150K+ daily new-user onboardings.",
      "Built a server-driven screen platform enabling 300+ dynamic screens across app modules, reducing reliance on native code.",
      "Implemented a PII tokenization system (20K reads / 5K writes per second) and migrated all customer PII onto it.",
      "Shipped a personalized nudge platform driving a 70% customer-retention rate for bill payments.",
      "Engineered datasource orchestration handling the same traffic with 70% fewer resources.",
      "Built config unit-test auto-generation, cutting overall testing time by 60%.",
      "Recognized with the Navi Spearhead award — top performer, Oct '24 quarter.",
    ],
  },
  {
    company: "SuperPe",
    role: "Software Engineering Intern",
    start: "Jan 2023",
    end: "Jun 2023",
    summary: "Payments and ordering.",
    highlights: [
      "Built a QR ordering system with Razorpay payments and Slack dispatch — daily QR order volume grew from 10 to 300.",
    ],
  },
  {
    company: "Samsung R&D Institute India",
    role: "Software Engineering Intern",
    start: "May 2022",
    end: "Jul 2022",
    summary: "Digital Wallet team.",
    highlights: [
      "Built a web interface displaying real-time payment status for the Digital Wallet team.",
    ],
  },
];

export const education = {
  school: "Birla Institute of Technology and Science, Pilani",
  degree: "B.E. Computer Science",
  period: "2019 – 2023",
  detail: "CGPA 8.68/10",
} as const;

export interface SkillGroup {
  title: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    title: "Languages",
    items: ["Java", "Kotlin", "Python", "C++", "TypeScript"],
  },
  {
    title: "Backend & Data",
    items: [
      "Spring Boot",
      "REST APIs",
      "Kafka",
      "Redis",
      "MySQL",
      "ScyllaDB",
      "PostgreSQL",
      "Apache Airflow",
      "Docker",
    ],
  },
  {
    title: "AWS",
    items: [
      "Lambda",
      "SQS / SNS",
      "EC2 / ECS",
      "RDS / Aurora",
      "DynamoDB",
      "DMS",
      "CloudWatch",
    ],
  },
  {
    title: "Observability",
    items: ["Grafana", "Prometheus", "Loki", "Tempo", "Alertmanager"],
  },
];
