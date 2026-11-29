import { ArrowUpRight } from "lucide-react";
import { cacheLife } from "next/cache";
import { profile } from "@/data/profile";
import { CopyEmail } from "@/components/copy-email";
import { Divider } from "@/components/divider";

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  const { name, email, philosophy, quote, socials } = profile;

  return (
    <footer className="mt-auto">
      <Divider />

      <div className="mx-auto max-w-5xl px-6">
        {/* Closing statement + contact */}
        <div className="py-12 sm:py-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            Contact
          </p>
          <h2 className="mt-3 max-w-3xl font-serif text-[clamp(1.75rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-tight">
            {philosophy.before}{" "}
            <em className="italic text-accent">{philosophy.accent}</em>
            {philosophy.after}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Have an interesting problem, an opportunity, or just want to talk
            about building things?
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${email}`}
              className="inline-flex h-11 items-center gap-1.5 rounded-full bg-accent px-5 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              Let&apos;s talk
              <ArrowUpRight className="size-3.5" />
            </a>
            <CopyEmail email={email} />
          </div>
        </div>

        {/* Quote + socials */}
        <div className="grid gap-10 border-t border-border py-10 md:grid-cols-[1fr_auto] md:gap-24">
          <figure className="max-w-md">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              A thought to leave you with
            </p>
            <blockquote className="mt-4 font-serif text-xl italic leading-snug sm:text-2xl">
              “{quote.text}”
            </blockquote>
            <figcaption className="mt-3 text-sm text-muted">
              —{" "}
              <a
                href={quote.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                {quote.author}
              </a>
              , {quote.note}
            </figcaption>
          </figure>

          <nav aria-label="Social links">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Elsewhere
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-10 gap-y-2.5 md:grid-cols-1">
              {socials.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-sm transition-colors hover:text-accent"
                  >
                    {label}
                    <ArrowUpRight className="size-3.5 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-1.5 border-t border-border py-6 text-xs text-muted sm:flex-row sm:justify-between">
          <p>
            © <CurrentYear /> {name}
          </p>
          <p>Built with Next.js, TypeScript & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
