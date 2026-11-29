import { recentExperience } from "@/data/experience";
import { ExperienceItem } from "@/components/experience-item";
import { SectionHeading } from "@/components/section-heading";

export function ExperienceSection() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
      <SectionHeading
        eyebrow="Experience"
        title="Where I've worked"
        href="/experience"
        linkLabel="Full experience"
      />
      <ul className="mt-12 border-b border-border">
        {recentExperience.map((item) => (
          <ExperienceItem key={item.id} item={item} />
        ))}
      </ul>
    </section>
  );
}
