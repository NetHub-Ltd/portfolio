type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="grid gap-5 md:grid-cols-[8rem_minmax(0,1fr)]">
      <span aria-hidden="true" className="pt-2 font-mono text-xs text-muted">
        {index} / 04
      </span>
      <div className="max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="display-font mt-4 text-4xl leading-[1.06] sm:text-5xl" id={`section-${index}`}>
          {title}
        </h2>
        {description ? (
          <p className="mt-5 max-w-xl text-base leading-7 text-muted">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
