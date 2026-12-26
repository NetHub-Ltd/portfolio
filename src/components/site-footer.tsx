import { Github, Mail, MessageCircle, Phone } from "lucide-react";
import { contact, site } from "@/lib/site-content";

const footerLinks = [
  { label: "Work", href: "/work/" },
  { label: "Capabilities", href: "/capabilities/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-canvas">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} Davie Karanja. Built with intention.
          </p>
          <nav aria-label="Site pages" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {footerLinks.map((item) => (
              <a
                className="inline-flex min-h-10 items-center text-sm font-semibold text-muted transition-colors hover:text-ink"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-bold uppercase tracking-widest text-muted">
            Direct contact
          </p>
          <nav aria-label="Contact and social links" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-ink"
              href={contact.phoneHref}
            >
              <Phone aria-hidden="true" size={15} />
              {contact.phoneDisplay}
            </a>
            <a
              className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-ink"
              href={contact.whatsappHref}
              rel="noopener noreferrer"
              target="_blank"
            >
              <MessageCircle aria-hidden="true" size={15} />
              WhatsApp
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a
              className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-ink"
              href={contact.emailHref}
            >
              <Mail aria-hidden="true" size={15} />
              {contact.email}
            </a>
            <a
              className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-ink"
              href={site.github}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Github aria-hidden="true" size={15} /> GitHub
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
