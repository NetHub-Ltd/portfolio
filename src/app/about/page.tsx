import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { ContactChannels } from "@/components/contact-channels";
import { PageHeader } from "@/components/page-header";
import { site } from "@/lib/site-content";

const title = "About Davie Karanja";
const description =
  "Davie Karanja is a software engineer, ICT professional and founder of NetHub, building software, websites and technology systems that solve practical problems.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about/" },
  openGraph: { title, description, url: "/about/", type: "profile" },
};

export default function AboutPage() {
  return (
    <main id="main">
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about/" },
        ]}
        description="Curious about how things work. Focused on making them work better."
        eyebrow="03 / About"
        title="About Davie Karanja"
      />

      <section aria-labelledby="about-profile" className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[8rem_minmax(0,1fr)] lg:px-12">
          <span aria-hidden="true" className="font-mono text-xs text-muted">
            01 / Profile
          </span>
          <div className="max-w-3xl space-y-6 text-base leading-8 text-muted">
            <h2 className="display-font text-3xl text-ink sm:text-4xl" id="about-profile">
              A practical approach to technology
            </h2>
            <p>
              I am Davie Karanja, a software engineer and ICT professional, and
              the founder of NetHub. My work brings together application
              development, web platforms, databases and infrastructure — with
              a practical focus on solving problems that matter.
            </p>
            <p>
              I care about the problem first, the people using the solution and
              the engineering that makes it dependable. That means understanding
              the actual need before choosing tools, keeping browser, backend
              and external-system boundaries clear, and making sure the work can
              be maintained, tested and improved.
            </p>
            <p>
              Through NetHub I am building products including{" "}
              <a
                className="font-bold text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
                href="/work/netpay/"
              >
                NetPay
              </a>{" "}
              (payment integrations), the{" "}
              <a
                className="font-bold text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
                href="/work/nethub/"
              >
                NetHub website
              </a>{" "}
              and{" "}
              <a
                className="font-bold text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
                href="/work/tawala/"
              >
                Tawala
              </a>{" "}
              (business management). Each case study explains what the project
              is solving and which skills the work demonstrates, while clearly
              separating delivered work from what is still in development.
            </p>
            <p>
              See the{" "}
              <a
                className="font-bold text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
                href="/capabilities/"
              >
                capabilities page
              </a>{" "}
              for a plain-language overview of what I do, or{" "}
              <a
                className="font-bold text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
                href="/contact/"
              >
                get in touch
              </a>{" "}
              to start a conversation.
            </p>
            <a
              className="inline-flex min-h-11 items-center gap-2 border-b border-ink pb-2 text-sm font-bold text-ink transition-colors hover:border-accent hover:text-accent"
              href={site.github}
              rel="noopener noreferrer"
              target="_blank"
            >
              Follow the work on GitHub <ArrowUpRight aria-hidden="true" size={16} />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-contact" className="section-rule bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="eyebrow">Contact</p>
          <h2 className="display-font mt-4 text-3xl sm:text-4xl" id="about-contact">
            Start a conversation
          </h2>
          <div className="mt-6">
            <ContactChannels layout="row" />
          </div>
        </div>
      </section>
    </main>
  );
}
