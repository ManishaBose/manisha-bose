import { skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/section-heading";

export function SkillsSection() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
      <SectionHeading eyebrow="Skills" title="Tools I work with" />

      <div className="mt-12 border-b border-border">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="grid gap-4 border-t border-border py-8 md:grid-cols-[11rem_1fr] md:gap-8"
          >
            {/* Category label + count */}
            <div className="font-mono text-xs uppercase leading-relaxed tracking-[0.2em] text-muted">
              <p>{group.title}</p>
              <p className="mt-1.5 opacity-60">
                {String(group.items.length).padStart(2, "0")}
              </p>
            </div>

            {/* Chips */}
            <ul className="flex flex-wrap gap-2.5">
              {group.items.map(({ name, icon: Icon }) => (
                <li
                  key={name}
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-foreground/5 px-3.5 py-2 text-sm transition-all duration-200 hover:border-accent/50 hover:bg-accent/10 motion-safe:hover:-translate-y-0.5"
                >
                  <Icon className="size-4 shrink-0 text-accent" aria-hidden />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
