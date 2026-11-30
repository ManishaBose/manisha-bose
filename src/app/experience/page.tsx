import type { Metadata } from "next";
import { experience } from "@/data/experience";
import { ExperienceDetail } from "@/components/experience-detail";
import { ExperienceTimeline } from "@/components/experience-timeline";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "My professional journey, the problems I've worked on, and the systems I've helped build.",
  alternates: { canonical: "/experience" },
};

const tags = ["1+ year experience", "Software Engineering", "Backend & GenAI"];

export default function ExperiencePage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
          Experience
        </p>
        <h1 className="mt-3 max-w-4xl text-balance font-serif text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.05] tracking-tight">
          Building, learning, and engineering along the{" "}
          <em className="italic text-accent">way</em>.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          My professional journey, the problems I&apos;ve worked on, and the
          systems I&apos;ve helped build.
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-border bg-foreground/5 px-3 py-1.5 text-sm text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
      </header>

      <section className="mt-12" aria-label="Career timeline">
        <ExperienceTimeline />
      </section>

      <div className="mt-8 grid gap-8">
        {experience.map((item) => (
          <ExperienceDetail key={item.id} item={item} />
        ))}
      </div>
    </main>
  );
}
