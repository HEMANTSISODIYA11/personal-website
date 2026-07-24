import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { SkillsGrid } from "@/components/sections/SkillsGrid";
import { education, site } from "../../../content/profile";

export const metadata: Metadata = {
  title: "About",
  description: `Who ${site.name} is: experience, skills, and education.`,
};

export default function AboutPage() {
  return (
    <Container wide>
      <div className="mx-auto max-w-3xl pt-16 sm:pt-24">
        <Eyebrow>About</Eyebrow>
        <h1 className="mt-5 font-serif text-4xl leading-tight text-ink">
          Backend engineer with a bias for <em className="text-accent">boring reliability</em>.
        </h1>
        <div className="mt-6 space-y-4 leading-relaxed text-muted">
          <p>
            I&apos;m Hemant — a software engineer who likes the parts of the stack users never
            see: login systems, data pipelines, orchestration frameworks, and the monitoring
            that tells you the truth at 3 a.m. I studied computer science at BITS Pilani and
            have spent my career on platform teams where the numbers are unforgiving — hundreds
            of thousands of requests a minute, real money, real PII.
          </p>
          <p>
            Right now I work on infrastructure at Keychain: search, data replication,
            developer platforms, and cost — the kind of work where success is measured in
            minutes of MTTR and dollars saved per month.
          </p>
        </div>
        <a
          href="/resume.pdf"
          className="mt-8 inline-block rounded border border-line px-4 py-2 font-mono text-sm text-ink transition-colors hover:border-accent hover:text-accent"
        >
          Download resume (PDF)
        </a>
      </div>

      <section className="mx-auto mt-24 max-w-3xl">
        <Eyebrow>Experience</Eyebrow>
        <div className="mt-8">
          <ExperienceTimeline />
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-3xl">
        <Eyebrow>Skills</Eyebrow>
        <div className="mt-8">
          <SkillsGrid />
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-3xl">
        <Eyebrow>Education</Eyebrow>
        <div className="mt-6 grid gap-3 sm:grid-cols-[10rem_1fr] sm:gap-8">
          <div className="font-mono text-xs leading-6 text-muted">{education.period}</div>
          <div>
            <h3 className="font-serif text-xl text-ink">{education.school}</h3>
            <p className="mt-1 text-sm text-muted">
              {education.degree} · {education.detail}
            </p>
          </div>
        </div>
      </section>
    </Container>
  );
}
