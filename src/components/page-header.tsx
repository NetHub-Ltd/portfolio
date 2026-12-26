type Breadcrumb = {
  label: string;
  href: string;
};

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  breadcrumbs?: Breadcrumb[];
};

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <section className="border-b border-line bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {breadcrumbs ? (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted">
              {breadcrumbs.map((crumb, index) => (
                <li className="flex items-center gap-2" key={crumb.href}>
                  {index > 0 ? <span aria-hidden="true">/</span> : null}
                  {index === breadcrumbs.length - 1 ? (
                    <span aria-current="page" className="text-ink">
                      {crumb.label}
                    </span>
                  ) : (
                    <a
                      className="underline decoration-line underline-offset-4 hover:text-ink hover:decoration-accent"
                      href={crumb.href}
                    >
                      {crumb.label}
                    </a>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display-font mt-5 max-w-4xl text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.04]">
          {title}
        </h1>
        {description ? (
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
}
