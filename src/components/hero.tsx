import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

// staggered fade-up; only runs if the user hasn't asked for reduced motion
const reveal = (delayMs: number) => ({
  className: "motion-safe:animate-fade-up",
  style: { animationDelay: `${delayMs}ms` },
});

export function Hero() {
  const { headline } = profile;

  return (
    <section className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-5xl flex-col justify-center px-6 py-8">
      {/* Eyebrow */}
      <p
        {...reveal(0)}
        className={`font-mono text-xs uppercase tracking-[0.2em] text-muted ${reveal(0).className}`}
      >
        {profile.role}
      </p>

      {/* Identity row */}
      <div
        {...reveal(80)}
        className={`mt-6 flex items-center gap-4 ${reveal(80).className}`}
      >
        <Image
          src={profile.photo}
          alt={profile.name}
          width={56}
          height={56}
          priority
          className="size-14 rounded-full border border-border object-cover"
        />
        <p className="font-serif text-2xl">{profile.name}</p>
      </div>

      {/* Headline */}
      <h1
        {...reveal(160)}
        className={`mt-8 max-w-4xl font-serif text-[clamp(3.75rem,8vw,6.5rem)] font-medium leading-[0.95] tracking-tight ${reveal(160).className}`}
      >
        {headline.before}{" "}
        <em className="italic text-accent">{headline.accent}</em>
        {headline.after}
      </h1>

      {/* Subtext */}
      <p
        {...reveal(240)}
        className={`mt-8 max-w-3xl text-base leading-relaxed text-muted sm:text-xl ${reveal(240).className}`}
      >
        {profile.subtext}
      </p>

      {/* Tags */}
      <ul
        {...reveal(320)}
        className={`mt-6 flex flex-wrap gap-1.5 sm:gap-2 ${reveal(320).className}`}
      >
        {profile.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-border bg-foreground/5 px-2.5 py-1 text-xs text-muted sm:px-4 sm:py-1.5 sm:text-sm"
          >
            {tag}
          </li>
        ))}
      </ul>
      {/* CTAs */}
      <div
        {...reveal(400)}
        className={`mt-10 flex flex-wrap items-center gap-5 ${reveal(400).className}`}
      >
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex h-11 items-center gap-1.5 rounded-full bg-accent px-5 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          Get in touch
          <ArrowUpRight className="size-3.5" />
        </a>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm text-foreground transition-colors hover:text-accent"
        >
          See my work
          <ArrowDownRight className="size-3.5" />
        </Link>
      </div>
    </section>
  );
}
