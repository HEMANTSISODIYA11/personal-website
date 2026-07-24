/** Mono section label — the site's structural annotation voice. */
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
      {children}
    </p>
  );
}
