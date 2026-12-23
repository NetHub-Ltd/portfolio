import { ArrowUpRight } from "lucide-react";

const navigation = [
  { label: "Work", href: "#work" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "About", href: "#about" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-canvas/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <a aria-label="Davie Karanja home" className="group flex items-center gap-3" href="#">
          <span className="flex size-9 items-center justify-center rounded-full bg-ink text-sm font-semibold tracking-tight text-canvas">
            DK
          </span>
          <span className="text-sm font-semibold tracking-tight">Davie Karanja</span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <a
              className="text-sm text-muted transition-colors hover:text-ink"
              href={item.href}
              key={item.label}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2.5 text-xs font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-canvas sm:text-sm"
          href="mailto:hello@nethub.co.ke"
        >
          Get in touch <ArrowUpRight aria-hidden="true" size={15} />
        </a>
      </div>
    </header>
  );
}
