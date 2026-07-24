import Link from "next/link";
import { hero, site } from "../../../content/profile";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ReadoutStrip } from "./ReadoutStrip";

export function Hero() {
  return (
    <section className="pt-16 sm:pt-24">
      <Eyebrow>
        {site.name} — {site.role}
      </Eyebrow>
      <h1 className="mt-5 max-w-2xl font-serif text-4xl leading-[1.15] text-ink sm:text-5xl">
        {hero.headline}
      </h1>
      <p className="mt-6 max-w-xl leading-relaxed text-muted">{hero.intro}</p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Link
          href="/about"
          className="rounded bg-accent px-4 py-2 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90"
        >
          About me
        </Link>
        <Link
          href="/contact"
          className="rounded border border-line px-4 py-2 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
        >
          Get in touch
        </Link>
      </div>
      <div className="mt-14">
        <ReadoutStrip />
      </div>
    </section>
  );
}
