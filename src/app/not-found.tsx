import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-5xl flex-1 flex-col justify-center px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
        Error 404
      </p>
      <h1 className="mt-3 max-w-3xl text-balance font-serif text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.05] tracking-tight">
        This page <em className="italic text-accent">wandered off</em>.
      </h1>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: "Blog", href: "/blogs" },
        ].map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              className="inline-block rounded-full border border-border bg-foreground/5 px-3 py-1.5 text-sm text-muted transition-colors hover:text-accent"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
