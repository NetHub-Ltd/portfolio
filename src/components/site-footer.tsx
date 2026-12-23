import { ArrowUpRight, Github } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-canvas">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} Davie Karanja. Built with intention.
        </p>
        <div className="flex items-center gap-6">
          <a
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
            href="https://github.com/daviekaranja"
            rel="noreferrer"
            target="_blank"
          >
            <Github aria-hidden="true" size={15} /> GitHub
          </a>
          <a
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
            href="mailto:hello@nethub.co.ke"
          >
            Email <ArrowUpRight aria-hidden="true" size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
