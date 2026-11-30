"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Mail, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { profile } from "@/data/profile";

const EMAIL = profile.email;
const RESUME = "/Manisha_Bose_Resume.pdf";

const links = [
  { label: "About", href: "/" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blogs" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // add background once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the mobile menu with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // on the home page, "About" / logo should scroll to top instead of no-op
  const handleHomeClick = (e: React.MouseEvent) => {
    setOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const onLinkClick = (href: string) => (e: React.MouseEvent) =>
    href === "/" ? handleHomeClick(e) : setOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
        open
          ? "border-border bg-background"
          : scrolled
            ? "border-border bg-background/80 backdrop-blur-md"
            : "border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        {/* Logo */}
        <Link
          href="/"
          onClick={handleHomeClick}
          aria-label="Home"
          className="italic font-calligraphy text-3xl font-semibold tracking-tight"
        >
          {/* swap for your icon: <Image src="/logo.svg" alt="" width={28} height={28} /> */}
          Manisha
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {links.map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={onLinkClick(href)}
                aria-current={isActive(href) ? "page" : undefined}
                className={`text-sm transition-colors hover:text-foreground ${
                  isActive(href) ? "text-foreground" : "text-muted"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <a
            href={RESUME}
            download
            className="inline-flex h-9 items-center gap-2 rounded-full border border-border px-4 text-sm text-muted transition-colors hover:text-foreground"
          >
            <Download className="size-4" />
            Resume
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex h-9 items-center gap-2 rounded-full bg-accent px-4 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            <Mail className="size-4" />
            Get in touch
          </a>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid size-9 place-items-center rounded-full border border-border text-muted transition-colors hover:text-foreground"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="border-t border-border px-6 pb-6 pt-2 md:hidden"
        >
          <ul className="flex flex-col">
            {links.map(({ label, href }) => (
              <li key={href} className="border-b border-border last:border-0">
                <Link
                  href={href}
                  onClick={onLinkClick(href)}
                  aria-current={isActive(href) ? "page" : undefined}
                  className={`block py-3 font-serif text-xl ${
                    isActive(href) ? "text-accent" : "text-foreground"
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-col gap-3">
            <a
              href={RESUME}
              download
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border text-sm"
            >
              <Download className="size-4" />
              Download resume
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-accent text-sm font-medium text-background"
            >
              <Mail className="size-4" />
              Get in touch
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
