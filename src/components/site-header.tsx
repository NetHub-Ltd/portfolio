import { ArrowUpRight, Menu } from "lucide-react";

const navigation = [
  { label: "Work", href: "#work" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-canvas/95 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-12">
        <a aria-label="Davie Karanja — home" className="group flex shrink-0 items-center gap-3" href="#main">
          <span className="flex size-9 items-center justify-center rounded-full bg-ink text-sm font-semibold tracking-tight text-canvas">
            DK
          </span>
          <span className="text-sm font-extrabold tracking-tight">Davie Karanja</span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {navigation.map((item) => (
            <a
              className="text-sm font-semibold text-muted transition-colors hover:text-ink"
              href={item.href}
              key={item.label}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <details className="relative md:hidden">
            <summary
              aria-label="Open site navigation"
              className="flex size-10 cursor-pointer list-none items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-surface focus-visible:outline-offset-4 [&::-webkit-details-marker]:hidden"
            >
              <Menu aria-hidden="true" size={19} />
            </summary>
            <nav
              aria-label="Mobile navigation"
              className="absolute right-0 top-12 z-50 flex min-w-48 flex-col gap-1 rounded-2xl border border-line bg-surface p-2 shadow-xl"
            >
              {navigation.map((item) => (
                <a
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-ink transition-colors hover:bg-canvas"
                  href={item.href}
                  key={item.label}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </details>
          <a
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2.5 text-xs font-bold transition-colors hover:border-ink hover:bg-ink hover:text-canvas sm:text-sm"
            href="mailto:hello@nethub.co.ke"
          >
            Get in touch <ArrowUpRight aria-hidden="true" size={15} />
          </a>
        </div>
      </div>
    </header>
  );
}
