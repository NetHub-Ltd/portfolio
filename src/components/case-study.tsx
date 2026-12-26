import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { ContactChannels } from "@/components/contact-channels";
import { PageHeader } from "@/components/page-header";
import { projects, type Project } from "@/lib/site-content";

function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="section-rule py-16 sm:py-20"
      id={id}
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[8rem_minmax(0,1fr)] lg:px-12">
        <span aria-hidden="true" className="font-mono text-xs text-muted">
          {index}
        </span>
        <div className="max-w-3xl">
          <h2 className="display-font text-3xl leading-tight sm:text-4xl">
            {title}
          </h2>
          <div className="mt-6 space-y-4 text-base leading-8 text-muted">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CaseStudy({ project }: { project: Project }) {
  const related = projects.filter((item) => item.slug !== project.slug);

  return (
    <main id="main">
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Work", href: "/work/" },
          { label: project.name, href: `/work/${project.slug}/` },
        ]}
        description={project.summary}
        eyebrow={`${project.number} · ${project.category}`}
        title={project.name}
      />

      <section aria-label="Project at a glance" className="bg-canvas py-12">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 lg:grid-cols-3 lg:px-12">
          <div className="border border-line bg-surface p-6">
            <p className="eyebrow">Status</p>
            <p className="mt-3 text-lg font-extrabold text-ink">{project.status}</p>
          </div>
          <div className="border border-line bg-surface p-6">
            <p className="eyebrow">Category</p>
            <p className="mt-3 text-lg font-extrabold text-ink">{project.category}</p>
          </div>
          <div className="border border-line bg-surface p-6">
            <p className="eyebrow">Public link</p>
            <a
              className="mt-3 inline-flex items-center gap-2 text-base font-extrabold text-ink underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent"
              href={project.externalUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              {project.externalLabel} <ArrowUpRight aria-hidden="true" size={16} />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>

      <Section id="problem" index="01 / Problem" title="The problem it addresses">
        {project.problem.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </Section>

      <Section id="constraints" index="02 / Constraints" title="Constraints that shape the work">
        {project.constraints.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </Section>

      <Section id="role" index="03 / Contribution" title="Davie's role">
        {project.role.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </Section>

      <Section id="solution" index="04 / Solution" title="Solution overview">
        {project.solution.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </Section>

      <Section id="workflows" index="05 / Workflows" title="Important workflows">
        <div className="grid gap-6 sm:grid-cols-2">
          {project.workflows.map((workflow) => (
            <article className="border border-line bg-surface p-6" key={workflow.title}>
              <p className="eyebrow">{workflow.status}</p>
              <h3 className="mt-3 text-lg font-extrabold text-ink">{workflow.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{workflow.detail}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="skills" index="06 / Skills" title="Skills demonstrated">
        <ul className="space-y-5">
          {project.skills.map((item) => (
            <li className="border-t border-line pt-5" key={item.skill}>
              <h3 className="text-base font-extrabold text-ink">{item.skill}</h3>
              <p className="mt-2 text-sm leading-7 text-muted">{item.evidence}</p>
            </li>
          ))}
        </ul>
        <p className="pt-2 text-sm font-bold text-accent-dark">
          Related capabilities:{" "}
          <a
            className="underline decoration-line underline-offset-4 hover:decoration-accent"
            href="/capabilities/"
          >
            {project.relatedCapabilities.join(" · ")}
          </a>
        </p>
      </Section>

      <Section id="quality" index="07 / Quality" title="Testing and quality">
        {project.testing.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </Section>

      <Section id="status" index="08 / Status" title="Outcome and what remains">
        {project.outcome.map((item) => (
          <p key={item}>{item}</p>
        ))}
        <h3 className="pt-4 text-lg font-extrabold text-ink">What remains</h3>
        {project.remains.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </Section>

      <section aria-labelledby="related-work" className="section-rule bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="eyebrow">Related work</p>
          <h2 className="display-font mt-4 text-3xl sm:text-4xl" id="related-work">
            Explore other projects
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {related.map((item) => (
              <a
                className="group border border-line bg-canvas p-6 transition-colors hover:border-accent/50"
                href={`/work/${item.slug}/`}
                key={item.slug}
              >
                <p className="eyebrow">{item.category}</p>
                <h3 className="display-font mt-3 flex items-center justify-between text-2xl">
                  {item.name}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                    size={18}
                  />
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">{item.summary}</p>
              </a>
            ))}
          </div>
          <div className="mt-12 border-t border-line pt-10">
            <p className="eyebrow">Start a conversation</p>
            <h2 className="display-font mt-4 text-2xl sm:text-3xl">
              Have a problem worth solving?
            </h2>
            <div className="mt-6">
              <ContactChannels layout="row" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
