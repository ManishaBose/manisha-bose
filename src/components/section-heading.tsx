import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Props = {
  eyebrow: string;
  title: string;
  href?: string;
  linkLabel?: string;
};

export function SectionHeading({ eyebrow, title, href, linkLabel }: Props) {
  return (
    <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
          {eyebrow}
        </p>
        <h2 className="mt-3 text-balance font-serif text-2xl font-medium tracking-tight sm:text-4xl">
          {title}
        </h2>
      </div>
      {href && (
        <Link
          href={href}
          className="group inline-flex shrink-0 items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
        >
          {linkLabel ?? "View all"}
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}
// return (
//     <div className="flex items-end justify-between gap-6">
//       <div>
//         <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
//           {eyebrow}
//         </p>
//         <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
//           {title}
//         </h2>
//       </div>
//       {href && (
//         <Link
//           href={href}
//           className="group inline-flex shrink-0 items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
//         >
//           {linkLabel ?? "View all"}
//           <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
//         </Link>
//       )}
//     </div>
//   );
