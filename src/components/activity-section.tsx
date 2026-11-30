import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { getGithubActivity } from "@/lib/github";
import { getLeetcodeStats } from "@/lib/leetcode";
import { Heatmap } from "@/components/heatmap";
import { SectionHeading } from "@/components/section-heading";

function Panel({
  title,
  href,
  children,
}: {
  title: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-foreground/5 p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
          {title}
        </h3>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-accent"
        >
          View profile
          <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
      {children}
    </div>
  );
}

function Stat({ value, label }: { value: string | number; label: string }) {
  return (
    <div>
      <p className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">{value}</p>
      <p className="mt-1 text-sm text-muted">{label}</p>
    </div>
  );
}

export async function ActivitySection() {
  const { handles } = profile;
  const [leetcode, github] = await Promise.all([
    getLeetcodeStats(handles.leetcode),
    getGithubActivity(handles.github),
  ]);

  const { solved } = leetcode;
  const rows = [
    ["Easy", solved.easy, "bg-accent/40"],
    ["Medium", solved.medium, "bg-accent/70"],
    ["Hard", solved.hard, "bg-accent"],
  ] as const;

  return (
    <section className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
      <SectionHeading eyebrow="Activity" title="Code, by the numbers" />

      <div className="mt-12 grid gap-6">
        {/* LeetCode */}
        <Panel
          title="LeetCode"
          href={`https://leetcode.com/u/${handles.leetcode}/`}
        >
          <div className="mt-6 grid gap-8 md:grid-cols-[auto_1fr] md:items-end md:gap-16">
            <Stat
              value={solved.all.toLocaleString("en-US")}
              label="problems solved"
            />
            <ul className="grid w-full gap-3">
              {rows.map(([label, n, color]) => (
                <li
                  key={label}
                  className="grid grid-cols-[4.5rem_1fr_2.5rem] items-center gap-3 text-sm"
                >
                  <span className="text-muted">{label}</span>
                  <span className="h-1.5 overflow-hidden rounded-full bg-foreground/10">
                    <span
                      className={`block h-full rounded-full ${color}`}
                      style={{
                        width: `${solved.all ? (n / solved.all) * 100 : 0}%`,
                      }}
                    />
                  </span>
                  <span className="text-right tabular-nums">{n}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-4">
            <Stat value={leetcode.streak} label="day streak" />
            <Stat value={leetcode.activeDays} label="active days this year" />
            {leetcode.contest && (
              <>
                <Stat
                  value={Math.round(leetcode.contest.maxRating)}
                  label="max rating"
                />
                <Stat
                  value={`Top ${Number(leetcode.contest.topPercentage.toFixed(2))}%`}
                  label={`globally · ${leetcode.contest.attended} contests`}
                />
              </>
            )}
          </div>

          {leetcode.days.length > 0 && (
            <div className="mt-8">
              <Heatmap days={leetcode.days} unit="submissions" />
            </div>
          )}
        </Panel>

        {/* GitHub */}
        <Panel title="GitHub" href={`https://github.com/${handles.github}`}>
          {github ? (
            <>
              <div className="mt-6">
                <Stat
                  value={github.total.toLocaleString("en-US")}
                  label="contributions in the last year"
                />
              </div>
              <div className="mt-8">
                <Heatmap days={github.days} unit="contributions" />
              </div>
            </>
          ) : (
            <p className="mt-6 text-muted">
              Activity is unavailable right now.
            </p>
          )}
        </Panel>
      </div>
    </section>
  );
}
