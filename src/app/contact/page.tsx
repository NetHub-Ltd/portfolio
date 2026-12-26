import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { ContactChannels } from "@/components/contact-channels";
import { PageHeader } from "@/components/page-header";
import { contact, site } from "@/lib/site-content";

const title = "Contact Davie Karanja";
const description =
  "Get in touch with Davie Karanja by phone on 0783202527, WhatsApp on the same number, or email hello@nethub.co.ke about projects, roles and collaborations.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact/" },
  openGraph: { title, description, url: "/contact/", type: "website" },
};

export default function ContactPage() {
  return (
    <main id="main">
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact/" },
        ]}
        description="Open to conversations about meaningful projects, opportunities and collaborations. Choose the channel that works best for you."
        eyebrow="04 / Contact"
        title="Have a problem worth solving?"
      />

      <section aria-labelledby="contact-channels" className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[8rem_minmax(0,1fr)] lg:px-12">
          <span aria-hidden="true" className="font-mono text-xs text-muted">
            01 / Channels
          </span>
          <div className="max-w-3xl">
            <h2 className="display-font text-3xl sm:text-4xl" id="contact-channels">
              Reach me directly
            </h2>
            <p className="mt-5 text-base leading-8 text-muted">
              Call {contact.phoneDisplay}, start a WhatsApp conversation on the
              same number, or send an email to {contact.email}. On a mobile
              device, the call and email links open the matching app.
            </p>
            <div className="mt-8">
              <ContactChannels />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="contact-profiles" className="section-rule bg-surface py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[8rem_minmax(0,1fr)] lg:px-12">
          <span aria-hidden="true" className="font-mono text-xs text-muted">
            02 / Elsewhere
          </span>
          <div className="max-w-3xl">
            <h2 className="display-font text-3xl sm:text-4xl" id="contact-profiles">
              Public profiles
            </h2>
            <ul className="mt-6 space-y-4 text-base leading-8 text-muted">
              <li>
                <a
                  className="inline-flex items-center gap-2 font-bold text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
                  href={site.github}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  GitHub — {site.github}{" "}
                  <ArrowUpRight aria-hidden="true" size={15} />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a
                  className="inline-flex items-center gap-2 font-bold text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
                  href={site.nethub}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  NetHub — {site.nethub}{" "}
                  <ArrowUpRight aria-hidden="true" size={15} />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
