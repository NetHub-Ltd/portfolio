import {
  ArrowDown,
  ArrowUpRight,
  Blocks,
  Code2,
  Database,
  Globe2,
  Server,
} from "lucide-react";
import { ContactChannels } from "@/components/contact-channels";
import { SectionHeading } from "@/components/section-heading";
import { capabilities, contact, projects, site } from "@/lib/site-content";

const capabilityIcons = [Code2, Globe2, Database, Server];

export default function Home() {
  return (
    <main id="main">
      <section
        aria-labelledby="intro-title"
        className="relative isolate overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="grain pointer-events-none absolute inset-0 -z-10"
        />
        <div className="mx-auto grid min-h-[calc(88svh-4.5rem)] max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-14 lg:grid-cols-[1.3fr_0.7fr] lg:gap-14 lg:px-12 lg:py-16">
          <div className="max-w-4xl">
            <div className="mb-6 flex items-center gap-3">
              <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
              <p className="eyebrow">
                Software engineer · ICT professional · Founder
              </p>
            </div>
            <h1
              className="display-font max-w-4xl text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.94]"
              id="intro-title"
            >
              I build technology that{" "}
              <em className="font-normal text-accent">solves</em> real problems.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted sm:text-xl sm:leading-9">
              I build software, websites and technology systems that help
              businesses work better. I care about the problem, the people
              using the solution and the engineering that makes it dependable.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                className="inline-flex min-h-12 items-center gap-3 rounded-full bg-ink px-6 py-4 text-sm font-bold text-canvas transition-transform hover:-translate-y-0.5"
                href="/work/"
              >
                Explore selected work{" "}
                <ArrowDown aria-hidden="true" size={16} />
              </a>
              <a
                className="inline-flex min-h-12 items-center gap-2 px-3 py-3 text-sm font-bold text-ink transition-colors hover:text-accent"
                href={contact.emailHref}
              >
                Start a conversation{" "}
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </div>
          </div>

          <aside
            aria-label="My approach to technology"
            className="relative hidden lg:block"
          >
            <div
              aria-hidden="true"
              className="absolute -right-4 -top-5 size-56 rounded-full border border-accent/20"
            />
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-11 size-56 rounded-full border border-accent/10"
            />
            <div className="relative ml-auto max-w-[21rem] border border-line bg-surface p-7 shadow-[0_24px_80px_-48px_rgba(31,58,46,0.4)]">
              <div className="flex items-center justify-between border-b border-line pb-5">
                <span className="eyebrow">A practical mindset</span>
                <Blocks aria-hidden="true" className="text-accent" size={19} />
              </div>
              <div className="space-y-6 py-7">
                <div>
                  <p className="display-font text-3xl">Understand.</p>
                  <p className="mt-1 text-sm text-muted">
                    Start with the actual need.
                  </p>
                </div>
                <div aria-hidden="true" className="h-px bg-line" />
                <div>
                  <p className="display-font text-3xl">Build.</p>
                  <p className="mt-1 text-sm text-muted">
                    Make the solution useful.
                  </p>
                </div>
                <div aria-hidden="true" className="h-px bg-line" />
                <div>
                  <p className="display-font text-3xl">Improve.</p>
                  <p className="mt-1 text-sm text-muted">
                    Keep it reliable and maintainable.
                  </p>
                </div>
              </div>
              <p className="border-t border-line pt-5 font-mono text-[0.65rem] tracking-wide text-muted">
                KENYA · WORKING WITH THE WORLD
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section
        aria-labelledby="section-01"
        className="section-rule bg-surface py-24 sm:py-32"
        id="work"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            index="01"
            eyebrow="Selected work"
            title="Ideas become useful when they work in the real world."
            description="A selection of products and platforms I am building through NetHub. Each case study explains the problem, the engineering decisions and the skills involved."
          />
          <div className="mt-16 grid gap-4 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                className="group flex min-h-[22rem] flex-col border border-line bg-canvas p-7 transition-colors hover:border-accent/50 sm:p-8"
                key={project.number}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-muted">
                    {project.number}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                    size={18}
                  />
                </div>
                <div className="mt-12">
                  <p className="eyebrow">{project.category}</p>
                  <h3 className="display-font mt-3 text-4xl">{project.name}</h3>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    {project.summary}
                  </p>
                </div>
                <div className="mt-auto flex items-center justify-between border-t border-line pt-6">
                  <span className="text-xs font-bold text-accent-dark">
                    {project.status}
                  </span>
                  <a
                    className="text-xs font-bold text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
                    href={`/work/${project.slug}/`}
                  >
                    Read {project.name} case study <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="section-02"
        className="section-rule py-24 sm:py-32"
        id="capabilities"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            index="02"
            eyebrow="What I do"
            title="The work goes beyond writing code."
            description="Useful technology depends on understanding how the pieces fit together: the interface, the data, the infrastructure and the people relying on it."
          />
          <div className="mt-16 grid gap-x-12 md:grid-cols-2">
            {capabilities.map((capability, index) => {
              const Icon = capabilityIcons[index];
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
                      0{index + 1}
                    </p>
                    <h3 className="mt-2 text-lg font-extrabold tracking-tight">
                      {capability.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-7 text-muted">
                      {capability.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="about-title"
        className="section-rule bg-night py-24 text-canvas sm:py-32"
        id="about"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[8rem_minmax(0,1fr)] lg:px-12">
          <span className="pt-2 font-mono text-xs text-white/55">03 / 04</span>
          <div className="max-w-3xl">
            <p className="eyebrow !text-[#e0a48d]">A little about me</p>
            <h2
              className="display-font mt-5 text-4xl leading-[1.08] sm:text-6xl"
              id="about-title"
            >
              Curious about how things work. Focused on making them work
              better.
            </h2>
            <p className="mt-8 max-w-2xl text-base leading-8 text-white/75">
              I am Davie, a software engineer and ICT professional, and the
              founder of NetHub. My work brings together application
              development, web platforms, databases and infrastructure — with
              a practical focus on solving problems that matter.
            </p>
            <a
              className="mt-9 inline-flex min-h-11 items-center gap-2 border-b border-white/45 pb-2 text-sm font-bold transition-colors hover:border-white"
              href={site.github}
              rel="noopener noreferrer"
              target="_blank"
            >
              Follow the work on GitHub{" "}
              <span className="sr-only">(opens in a new tab)</span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="contact-title"
        className="section-rule py-24 sm:py-28"
        id="contact"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="eyebrow">04 / 04 · Contact</p>
            <h2
              className="display-font mt-5 text-5xl leading-[1.02] sm:text-7xl"
              id="contact-title"
            >
              Have a problem worth solving?
            </h2>
            <p className="mt-6 max-w-lg text-base leading-7 text-muted">
              I am open to conversations about meaningful projects,
              opportunities and collaborations. Call, message on WhatsApp or
              send an email.
            </p>
          </div>
          <ContactChannels layout="row" />
        </div>
      </section>
    </main>
  );
}
