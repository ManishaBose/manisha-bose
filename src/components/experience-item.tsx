import type { Experience } from "@/data/experience";

type Props = {
  item: Experience;
  showHighlights?: boolean;
};

export function ExperienceItem({ item, showHighlights = false }: Props) {
  const {
    company,
    role,
    type,
    location,
    period,
    current,
    summary,
    highlights,
    stack,
    url,
  } = item;

  return (
    <li
      id={item.id}
      className="grid gap-3 border-t border-border py-8 md:grid-cols-[11rem_1fr] md:gap-8"
    >
      {/* Left: period + type */}
      <div className="font-mono text-xs uppercase leading-relaxed tracking-[0.15em] text-muted">
        <p className="flex items-center gap-2">
          {current && (
            <span
              className="size-1.5 rounded-full bg-accent"
              aria-label="Current role"
            />
          )}
          {period}
        </p>
        <p className="mt-1.5">
          {type} · {location}
        </p>
      </div>

      {/* Right: role + details */}
      <div>
        <h3 className="font-serif text-2xl font-medium tracking-tight sm:text-3xl">
          {role}
        </h3>
        <p className="mt-1 text-muted">
          {url ? (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {company}
            </a>
          ) : (
            company
          )}
        </p>

        <p className="mt-4 max-w-xl leading-relaxed text-muted">{summary}</p>

        {showHighlights && (
          <ul className="mt-4 max-w-xl list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-border">
            {highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-border bg-foreground/5 px-2.5 py-1 text-xs text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
