import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { socials } from "../../../content/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach out — email, LinkedIn, or GitHub.",
};

const CHANNELS = [
  {
    label: "Email",
    value: socials.email,
    href: `mailto:${socials.email}`,
    note: "Best for anything substantial — I read everything.",
  },
  {
    label: "LinkedIn",
    value: "hemant-singh-sisodiya",
    href: socials.linkedin,
    note: "Work history and professional network.",
  },
  {
    label: "GitHub",
    value: "HEMANTSISODIYA11",
    href: socials.github,
    note: "Code, experiments, and implementations.",
  },
] as const;

export default function ContactPage() {
  return (
    <Container>
      <div className="pt-16 sm:pt-24">
        <Eyebrow>Contact</Eyebrow>
        <h1 className="mt-5 font-serif text-4xl text-ink">Get in touch</h1>
        <p className="mt-3 max-w-xl leading-relaxed text-muted">
          Have an idea to bounce around, a system to debate, or a role to discuss?
          Pick a channel.
        </p>
      </div>

      <ul className="mt-12 divide-y divide-line">
        {CHANNELS.map((channel) => (
          <li key={channel.label} className="py-6 first:pt-0">
            <a href={channel.href} target="_blank" rel="noreferrer" className="group grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-8">
              <span className="font-mono text-xs uppercase leading-6 tracking-[0.18em] text-muted">
                {channel.label}
              </span>
              <span>
                <span className="font-mono text-sm text-accent group-hover:underline">
                  {channel.value}
                </span>
                <span className="mt-1 block text-sm text-muted">{channel.note}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      {/*
       * Reserved: meeting booking. When ready, add a Cal.com (or similar)
       * embed section here — the layout expects it below the channel list.
       */}
      <div className="mt-12 rounded-lg border border-dashed border-line px-6 py-8">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
          coming soon
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Direct meeting booking is on the roadmap — soon you&apos;ll be able to grab time
          on my calendar right here.
        </p>
      </div>
    </Container>
  );
}
