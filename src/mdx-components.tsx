import type { MDXComponents } from "mdx/types";
import Link from "next/link";

const components: MDXComponents = {
  h2: (props) => (
    <h2
      className="mt-12 mb-4 font-serif text-2xl font-medium tracking-tight text-foreground sm:text-3xl"
      {...props}
    />
  ),
  h3: (props) => (
    <h3
      className="mt-8 mb-3 font-serif text-xl font-medium tracking-tight text-foreground"
      {...props}
    />
  ),
  p: (props) => (
    <p className="my-5 text-base leading-[1.8] text-foreground/85 sm:text-lg" {...props} />
  ),
  ul: (props) => (
    <ul
      className="my-5 list-disc space-y-2 pl-6 leading-[1.8] text-foreground/85 marker:text-muted sm:text-lg"
      {...props}
    />
  ),
  ol: (props) => (
    <ol
      className="my-5 list-decimal space-y-2 pl-6 leading-[1.8] text-foreground/85 marker:text-muted sm:text-lg"
      {...props}
    />
  ),
  strong: (props) => (
    <strong className="font-semibold text-foreground" {...props} />
  ),
  blockquote: (props) => (
    <blockquote
      className="my-8 border-l-2 border-accent pl-5 font-serif text-xl italic text-foreground"
      {...props}
    />
  ),
  hr: () => <hr className="my-12 border-border" />,
  a: ({ href = "", ...props }) =>
    href.startsWith("/") ? (
      <Link
        href={href}
        className="text-accent underline underline-offset-4"
        {...props}
      />
    ) : (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-accent underline underline-offset-4"
        {...props}
      />
    ),
  code: (props) => (
    <code
      className="rounded bg-foreground/10 px-1.5 py-0.5 font-mono text-[0.9em]"
      {...props}
    />
  ),
  pre: (props) => (
    <pre
      className="my-6 overflow-x-auto rounded-lg border border-border bg-foreground/5 p-4 font-mono text-sm [&_code]:bg-transparent [&_code]:p-0"
      {...props}
    />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
