import Link from "next/link";
import { cacheLife } from "next/cache";
import { experience } from "@/data/experience";

const monthIndex = (iso: string) => {
  const [y, m] = iso.split("-").map(Number);
  return y * 12 + (m - 1);
};

export async function ExperienceTimeline() {
  "use cache";
  cacheLife("days");

  const today = new Date();
  const now =
    today.getUTCFullYear() * 12 +
    today.getUTCMonth() +
    (today.getUTCDate() - 1) / 31;

  const items = experience.map((e) => ({
    ...e,
    from: monthIndex(e.start),
    // an end month is inclusive, so the bar runs to the end of it
    to: e.end ? monthIndex(e.end) + 1 : now,
  }));

  const rangeStart = Math.min(...items.map((i) => i.from));
  const span = now - rangeStart;
  const pct = (v: number) => ((v - rangeStart) / span) * 100;

  const firstYear = Math.floor(rangeStart / 12);
  const lastYear = Math.floor(now / 12);
  const years = Array.from(
    { length: lastYear - firstYear + 1 },
    (_, i) => firstYear + i,
  );

  return (
    <div className="rounded-xl border border-border bg-foreground/5 p-5 sm:p-8">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-serif text-2xl font-medium tracking-tight sm:text-3xl">
          Career timeline
        </h2>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
          {firstYear}–Present
        </p>
      </div>

      <div className="relative mt-8">
        {/* Year labels and gridlines */}
        <div className="relative h-6 font-mono text-xs uppercase tracking-[0.15em] text-muted">
          {years.map((y) => {
            const left = Math.max(0, pct(y * 12));
            return (
              <span
                key={y}
                className="absolute"
                style={{ left: `${left}%` }}
                aria-hidden="true"
              >
                {y}
              </span>
            );
          })}
          <span className="absolute right-0 flex items-center gap-1.5 text-accent">
            <span className="size-1.5 rounded-full bg-accent" />
            Now
          </span>
        </div>

        <div className="relative">
          {years.slice(1).map((y) => (
            <div
              key={y}
              aria-hidden="true"
              className="absolute inset-y-0 w-px bg-border/60"
              style={{ left: `${pct(y * 12)}%` }}
            />
          ))}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 w-px bg-accent"
          />

          <ul>
            {items.map((item) => {
              const left = pct(item.from);
              const width = pct(item.to) - left;
              const right = 100 - left - width;
              const labelLeft = left > right;
              const tipRight = left + width / 2 > 50;
              return (
                <li
                  key={item.id}
                  className="relative h-14 border-t border-border/60"
                >
                  <div
                    className="group absolute top-2 h-10 hover:z-30 focus-within:z-30"
                    style={{ left: `${left}%`, width: `${width}%` }}
                  >
                    <Link
                      href={`#${item.id}`}
                      aria-label={`${item.role}, ${item.company}, ${item.period}`}
                      className={`block size-full rounded-xl border transition-all duration-200 hover:brightness-110 motion-safe:group-hover:-translate-y-0.5 ${
                        item.current
                          ? "border-accent bg-accent"
                          : "border-border bg-foreground/15"
                      }`}
                    />
                    <div
                      role="tooltip"
                      className={`pointer-events-none absolute top-full z-30 mt-2 w-60 translate-y-1 rounded-lg border border-border bg-background p-3 text-left opacity-0 shadow-lg transition duration-150 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 ${
                        tipRight ? "right-0" : "left-0"
                      }`}
                    >
                      <p className="font-medium">{item.company}</p>
                      <p className="mt-0.5 text-sm text-muted">{item.role}</p>
                      <p className="mt-2 border-t border-border pt-2 font-mono text-xs text-muted">
                        {item.period.replace("–", "-")}
                      </p>
                    </div>
                  </div>

                  {/* Label always sits outside the bar, on the side with more room */}
                  <span
                    className="pointer-events-none absolute top-2 flex h-10 items-center text-sm font-medium"
                    style={
                      labelLeft
                        ? { right: `${100 - left}%`, maxWidth: `${left}%`, paddingRight: 12 }
                        : { left: `${left + width}%`, maxWidth: `${right}%`, paddingLeft: 12 }
                    }
                  >
                    <span className="truncate">{item.role}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
