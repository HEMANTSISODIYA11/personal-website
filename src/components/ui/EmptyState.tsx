import Link from "next/link";

/**
 * Designed empty state — Blog and Videos launch before their content does,
 * so "nothing here yet" is a first-class screen, not a broken one.
 */
export function EmptyState({
  status,
  title,
  body,
  action,
}: {
  /** Mono status line, e.g. "0 posts · queue warming up" */
  status: string;
  title: string;
  body: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="rounded-lg border border-dashed border-line bg-surface px-6 py-12 text-center sm:px-12">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">{status}</p>
      <h2 className="mt-4 font-serif text-2xl text-ink">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">{body}</p>
      {action && (
        <Link
          href={action.href}
          className="mt-6 inline-block font-mono text-sm text-accent underline decoration-line underline-offset-4 hover:decoration-accent"
        >
          {action.label} →
        </Link>
      )}
    </div>
  );
}
