import { experience } from "../../../content/profile";

/**
 * Career timeline. Years are the structural device — dates carry real
 * information, so they get the mono annotation treatment.
 */
export function ExperienceTimeline() {
  return (
    <ol className="space-y-12">
      {experience.map((job) => (
        <li key={`${job.company}-${job.start}`} className="grid gap-3 sm:grid-cols-[10rem_1fr] sm:gap-8">
          <div className="font-mono text-xs leading-6 text-muted">
            {job.start} — {job.end ?? "present"}
          </div>
          <div>
            <h3 className="font-serif text-xl text-ink">
              {job.role} · <span className="text-accent">{job.company}</span>
            </h3>
            <p className="mt-1 text-sm text-muted">{job.summary}</p>
            <ul className="mt-4 space-y-2">
              {job.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-sm leading-relaxed text-ink">
                  <span aria-hidden className="mt-[0.55em] h-px w-3 shrink-0 bg-accent" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
