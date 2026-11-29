import { certifications, education } from "@/data/education";
import { SectionHeading } from "@/components/section-heading";

const panel = "rounded-xl border border-border bg-foreground/5 p-5 sm:p-6";

export function EducationSection() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
      <SectionHeading eyebrow="Background" title="Education & certifications" />

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {/* Education */}
        <div className={panel}>
          {education.map((e, i) => (
            <div
              key={e.id}
              className={
                i > 0 ? "mt-6 border-t border-dotted border-border pt-6" : ""
              }
            >
              <h3 className="font-serif text-xl font-medium tracking-tight sm:text-2xl">
                {e.institution}
              </h3>
              <p className="mt-1 text-muted">{e.degree}</p>
              <p className="mt-2 text-sm text-muted/80">
                {[e.period, e.grade].filter(Boolean).join(" · ")}
              </p>
              {e.location && (
                <p className="mt-1 text-sm text-muted/80">{e.location}</p>
              )}

              {e.coursework && (
                <div className="mt-5 border-t border-dotted border-border pt-5">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                    Relevant coursework
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {e.coursework.map((c) => (
                      <li
                        key={c}
                        className="rounded-md border border-border bg-foreground/5 px-2.5 py-1 text-xs text-muted"
                      >
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className={panel}>
          <h3 className="font-serif text-xl font-medium tracking-tight sm:text-2xl">
            Certifications
          </h3>

          <ul className="mt-4">
            {certifications.map((cert) => (
              <li
                key={cert.name}
                className="border-t border-dotted border-border py-4 first:border-t-0 last:pb-0"
              >
                <p className="font-medium leading-snug">{cert.name}</p>
                <p className="mt-1 text-sm text-muted">
                  {[
                    cert.date,
                    cert.issuer,
                    cert.validUntil && `Valid to ${cert.validUntil}`,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                  {cert.url && (
                    <>
                      {" · "}
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-dotted underline-offset-4 transition-colors hover:text-accent"
                      >
                        Verify
                      </a>
                    </>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
