import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { projects } from "@/lib/site-content";

const title = "Work — Selected Projects";
const description =
  "Case studies for NetPay, the NetHub website and Tawala: the problems solved, engineering decisions, skills demonstrated and current status.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work/" },
  openGraph: { title, description, url: "/work/", type: "website" },
};

export default function WorkPage() {
  return (
    <main id="main">
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Work", href: "/work/" },
        ]}
        description={description}
        eyebrow="01 / Selected work"
        title="Work that solves real problems"
      />

      <section aria-labelledby="work-index-title" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <h2 className="sr-only" id="work-index-title">
            Project case studies
          </h2>
          <div className="grid gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                className="group flex flex-col border border-line bg-surface p-7 transition-colors hover:border-accent/50 sm:p-8"
                key={project.slug}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-muted">
                    {project.number}
                  </span>
                  <span className="text-xs font-bold text-accent-dark">
                    {project.status}
                  </span>
                </div>
                <p className="eyebrow mt-10">{project.category}</p>
                <h3 className="display-font mt-3 text-4xl">
                  <a
                    className="hover:text-accent-dark"
                    href={`/work/${project.slug}/`}
                  >
                    {project.name}
                  </a>
                </h3>
                <p className="mt-4 text-sm leading-7 text-muted">
                  {project.summary}
                </p>
                <a
                  className="mt-auto inline-flex items-center gap-2 border-t border-line pt-6 text-xs font-bold text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
                  href={`/work/${project.slug}/`}
                >
                  Read the {project.name} case study{" "}
                  <ArrowUpRight aria-hidden="true" size={15} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
