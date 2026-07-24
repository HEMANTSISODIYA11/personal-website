import { site, socials } from "../../../content/profile";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-5 py-8 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <nav aria-label="Social links" className="flex gap-5">
          <a className="hover:text-accent" href={socials.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="hover:text-accent" href={socials.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="hover:text-accent" href={`mailto:${socials.email}`}>
            Email
          </a>
          <a className="hover:text-accent" href="/rss.xml">
            RSS
          </a>
        </nav>
      </div>
    </footer>
  );
}
