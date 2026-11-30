import type { Experience } from "@/data/experience";

const label = "font-medium text-foreground";

export function ExperienceDetail({ item }: { item: Experience }) {
  const {
    id,
    role,
    company,
    type,
    location,
    period,
    current,
    summary,
    highlights,
    impact,
    contributions,
    stack,
    url,
  } = item;

  const bullets = impact ? contributions : highlights;

  return (
    <article
      id={id}
      className="scroll-mt-24 rounded-xl border border-border bg-foreground/5 p-6 sm:p-8"
    >
      <div className="flex items-center justify-between gap-4">
        {current ? (
          <span className="rounded-full bg-accent/15 px-2.5 py-1 text-xs font-medium text-accent">
            Current position
          </span>
        ) : (
          <span />
        )}
        <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
          {period.replace("–", "—")}
        </p>
      </div>

      <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight sm:text-5xl">
        {role}
      </h2>
      <p className="mt-3 font-medium">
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
      <p className="mt-1 text-sm text-muted">
        {location} · {type}
      </p>

      <div className="mt-6 border-t border-border pt-6">
        <h3 className={label}>Overview</h3>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted">{summary}</p>
      </div>

      {impact && (
        <div className="mt-6">
          <h3 className={label}>Selected contributions</h3>
          <ul className="mt-2">
            {impact.map((m) => (
              <li
                key={m.title}
                className="grid items-start gap-2 border-b border-border py-5 last:border-b-0 sm:grid-cols-[8rem_1fr] sm:gap-6"
              >
                <p className="font-serif text-4xl font-medium tracking-tight text-accent sm:text-5xl">
                  {m.value}
                </p>
                <div>
                  <p className="font-medium">{m.title}</p>
                  <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">
                    {m.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {bullets && bullets.length > 0 && (
        <div className="mt-6">
          <h3 className={label}>
            {impact ? "Other engineering contributions" : "Selected contributions"}
          </h3>
          <ul className="mt-3 max-w-3xl list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-border">
            {bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-6 border-t border-border pt-6">
        <h3 className={label}>Technology</h3>
        <ul className="mt-3 flex flex-wrap gap-1.5">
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
    </article>
  );
}
