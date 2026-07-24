import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container>
      <div className="pt-24 text-center sm:pt-32">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
          404 · route not found
        </p>
        <h1 className="mt-4 font-serif text-4xl text-ink">This page doesn&apos;t exist</h1>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">
          The address may be mistyped, or the page may have moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block rounded bg-accent px-4 py-2 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90"
        >
          Back to home
        </Link>
      </div>
    </Container>
  );
}
