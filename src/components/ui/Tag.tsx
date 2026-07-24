/** Small mono chip for post tags and skills. */
export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded border border-line bg-surface px-2 py-0.5 font-mono text-xs text-muted">
      {children}
    </span>
  );
}
