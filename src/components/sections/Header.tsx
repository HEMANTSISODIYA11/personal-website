"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/videos", label: "Videos" },
  { href: "/contact", label: "Contact" },
] as const;

export function Header() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg/90 backdrop-blur">
      {/* On mobile the nav wraps to its own row below wordmark + toggle. */}
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center px-5 py-2.5 sm:h-14 sm:px-8 sm:py-0">
        <Link
          href="/"
          className="mr-auto font-mono text-sm tracking-tight text-ink hover:text-accent"
        >
          hemant<span className="text-accent">@</span>sisodiya
        </Link>
        <nav
          aria-label="Main"
          className="order-last -mx-2 mt-1.5 flex w-full items-center sm:order-none sm:mx-0 sm:mt-0 sm:w-auto"
        >
          {NAV.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={`rounded px-2 py-1 text-sm transition-colors sm:px-3 ${
                isActive(href)
                  ? "font-medium text-accent"
                  : "text-muted hover:text-ink"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
