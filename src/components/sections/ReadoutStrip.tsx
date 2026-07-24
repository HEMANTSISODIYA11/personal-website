import { hero } from "../../../content/profile";

/**
 * The site's signature element: career stats presented like a monitoring
 * footer — mono type, pulsing status dot, label/value pairs.
 */
export function ReadoutStrip() {
  return (
    <div className="rounded-lg border border-line bg-surface px-4 py-3">
      <dl className="flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-xs">
        <div className="flex items-center gap-2">
          <span aria-hidden className="status-dot h-2 w-2 rounded-full bg-accent" />
          <span className="uppercase tracking-[0.14em] text-muted">operational</span>
        </div>
        {hero.readout.map(({ label, value }) => (
          <div key={label} className="flex items-baseline gap-2">
            <dt className="text-muted">{label}</dt>
            <dd className="font-medium text-ink">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
