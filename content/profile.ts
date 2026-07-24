/**
 * Single source of truth for everything about Hemant.
 *
 * Pages and components render whatever this file provides — updating your
 * bio, adding a job, or changing a link never requires touching a component.
 */

export const site = {
  name: "Hemant Singh Sisodiya",
  role: "Software Engineer",
  url: "https://hemantsinghsisodiya.com",
  description:
    "Software engineer building backend systems and infrastructure — distributed systems, data pipelines, and platforms that hold under load.",
  locale: "en_US",
} as const;

export const socials = {
  email: "contacthemant108@gmail.com",
  github: "https://github.com/HEMANTSISODIYA11",
  linkedin: "https://www.linkedin.com/in/hemant-singh-sisodiya-a202a0207/",
  // Add later: youtube, x/twitter — Contact and Footer pick these up automatically.
} as const;

export const hero = {
  headline: "Software engineer for the systems nobody sees — until they fail.",
  intro:
    "I build backend platforms and infrastructure: authentication that holds at 1.4M requests/min, data pipelines that migrate live customer PII, and the monitoring that keeps it all honest.",
  /** The signature "readout strip" — monitoring-style stats about a career. */
  readout: [
    { label: "shipping since", value: "2023" },
    { label: "logins sustained", value: "450K/min" },
    { label: "MTTR", value: "15 min" },
    { label: "infra saved", value: "$44K/mo" },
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
    role: "Software Engineer",
    start: "Aug 2025",
    end: null,
    summary:
      "Platform and infrastructure engineering — search, data replication, observability, and the internal developer platform.",
    highlights: [
      "Led the Algolia → Typesense search migration, cutting infrastructure costs by $40K/month.",
      "Built monitoring and alerting across Java, Python, and Node.js services, AWS, and Kubernetes — reducing MTTR to 15 minutes.",
      "Designed a self-hosted data-migration platform on PeerDB, replacing AWS DMS for PostgreSQL replication with DDL sync — 40% faster syncs, $4K/month saved.",
      "Led development of the internal developer platform: onboarding/offboarding, app config management, database sync pipelines, and JIT database access — contributing to SOC 2 compliance.",
      "Built a rate-limiting service on Envoy Gateway with configurable per-route limits.",
      "Built a CDC pipeline (self-hosted PeerDB + custom SNS connector) enabling selective reindexing and intelligent cache invalidation.",
      "Integrated FingerprintJS with Cloudflare to auto-block malicious IPs, sharply reducing scraping and abusive traffic.",
    ],
  },
  {
    company: "Navi Technologies",
    role: "Software Engineer",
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
    items: ["Java", "Kotlin", "Go", "Python", "C++", "TypeScript", "Terraform"],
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
