import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { contact } from "@/lib/site-content";

type ContactChannelsProps = {
  layout?: "stacked" | "row";
};

export function ContactChannels({ layout = "stacked" }: ContactChannelsProps) {
  const wrapper =
    layout === "row"
      ? "flex flex-col gap-4 sm:flex-row sm:flex-wrap"
      : "grid gap-4 sm:grid-cols-3";

  return (
    <div className={wrapper}>
      <a
        className="inline-flex min-h-12 items-center gap-3 rounded-full bg-ink px-6 py-3 text-sm font-bold text-canvas transition-colors hover:bg-accent-dark"
        href={contact.phoneHref}
      >
        <Phone aria-hidden="true" size={16} />
        Call {contact.phoneDisplay}
      </a>
      <a
        className="inline-flex min-h-12 items-center gap-3 rounded-full bg-ink px-6 py-3 text-sm font-bold text-canvas transition-colors hover:bg-accent-dark"
        href={contact.whatsappHref}
        rel="noopener noreferrer"
        target="_blank"
      >
        <MessageCircle aria-hidden="true" size={16} />
        WhatsApp {contact.phoneDisplay}
        <span className="sr-only">(opens WhatsApp in a new tab)</span>
      </a>
      <a
        className="inline-flex min-h-12 items-center gap-3 rounded-full border border-ink/25 bg-surface px-6 py-3 text-sm font-bold text-ink transition-colors hover:border-accent hover:text-accent-dark"
        href={contact.emailHref}
      >
        <Mail aria-hidden="true" size={16} />
        {contact.email}
        <ArrowUpRight aria-hidden="true" size={15} />
      </a>
    </div>
  );
}
