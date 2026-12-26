import { Code2, Database, Globe2, Server } from "lucide-react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { capabilities } from "@/lib/site-content";

const iconMap = [Code2, Globe2, Database, Server];

const title = "Capabilities — Skills Backed by Work";
const description =
  "How Davie Karanja applies software development, web platforms, data and business systems, and infrastructure engineering — linked to concrete project case studies.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/capabilities/" },
  openGraph: { title, description, url: "/capabilities/", type: "website" },
};

export default function CapabilitiesPage() {
  return (
    <main id="main">
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Capabilities", href: "/capabilities/" },
        ]}
        description={description}
        eyebrow="02 / What I do"
        title="The work goes beyond writing code"
      />

      <section aria-labelledby="capabilities-list" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <h2 className="sr-only" id="capabilities-list">
            Capability areas
          </h2>
          <div className="grid gap-x-12 md:grid-cols-2">
            {capabilities.map((capability, index) => {
              const Icon = iconMap[index];
              return (
                <article
                  className="grid grid-cols-[3rem_minmax(0,1fr)] gap-5 border-t border-line py-8"
                  key={capability.title}
                >
                  <span className="flex size-11 items-center justify-center rounded-full bg-surface text-accent">
                    <Icon aria-hidden="true" size={19} />
                  </span>
                  <div>
                    <p className="font-mono text-[0.65rem] text-muted">
                      {capability.number}
                    </p>
                    <h3 className="mt-2 text-lg font-extrabold tracking-tight">
                      {capability.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-7 text-muted">
                      {capability.description}
                    </p>
                    <p className="mt-4 text-xs font-bold uppercase tracking-wider text-accent-dark">
                      Evidence:
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                      {capability.projects.map((link) => (
                        <li key={link.href}>
                          <a
                            className="text-sm font-bold text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
                            href={link.href}
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
