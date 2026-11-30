import type { Day } from "@/lib/activity";

type Cell = Day | null;

const LEVELS = [
  "bg-foreground/10",
  "bg-accent/30",
  "bg-accent/55",
  "bg-accent/80",
  "bg-accent",
];

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// group days into Sunday-first weeks, padding the first week
function toWeeks(days: Day[]): Cell[][] {
  if (!days.length) return [];
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const weeks: Cell[][] = [];
  let current: Cell[] = Array(
    new Date(sorted[0].date + "T00:00:00Z").getUTCDay(),
  ).fill(null);
  for (const d of sorted) {
    current.push(d);
    if (current.length === 7) {
      weeks.push(current);
      current = [];
    }
  }
  if (current.length) weeks.push(current);
  return weeks;
}

function monthLabels(weeks: Cell[][]) {
  const labels = new Map<number, string>();
  let prev = -1;
  weeks.forEach((week, i) => {
    const first = week.find((c): c is Day => c !== null);
    if (!first) return;
    const m = new Date(first.date + "T00:00:00Z").getUTCMonth();
    if (m !== prev) {
      labels.set(i, MONTHS[m]);
      prev = m;
    }
  });
  // drop a cramped first label
  const idx = [...labels.keys()];
  if (idx.length > 1 && idx[1] - idx[0] < 3) labels.delete(idx[0]);
  return labels;
}

// intensity is relative to a busy day (90th percentile), so one huge day
// doesn't wash out the rest of the graph
function makeLevel(days: Day[]) {
  const nonZero = days
    .map((d) => d.count)
    .filter((c) => c > 0)
    .sort((a, b) => a - b);
  const ref = nonZero.length ? nonZero[Math.floor(nonZero.length * 0.9)] : 0;
  return (count: number) =>
    count <= 0 || ref <= 0
      ? 0
      : Math.min(4, Math.max(1, Math.ceil((count / ref) * 4)));
}

// keep tooltips inside the container at the left and right edges
function side(i: number, total: number) {
  if (i < total * 0.3) return "left-0";
  if (i > total * 0.7) return "right-0";
  return "left-1/2 -translate-x-1/2";
}

export function Heatmap({ days, unit }: { days: Day[]; unit: string }) {
  const weeks = toWeeks(days);
  if (!weeks.length) return null;

  const labels = monthLabels(weeks);
  const level = makeLevel(days);
  const fmt = (date: string) =>
    new Date(date + "T00:00:00Z").toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    });

  return (
    <div>
      <div className="pb-1">
        <div className="flex w-full gap-px md:gap-[3px]">
          {weeks.map((week, i) => (
            <div
              key={i}
              className="flex min-w-0 flex-1 flex-col gap-px md:gap-[3px]"
            >
              {/* month label row; absolute so text never widens the column */}
              <div className="relative h-4">
                {labels.has(i) && (
                  <span
                    className={`absolute left-0 whitespace-nowrap text-[10px] leading-4 text-muted ${
                      MONTHS.indexOf(labels.get(i)!) % 2 === 1 ? "max-md:hidden" : ""
                    }`}
                  >
                    {labels.get(i)}
                  </span>
                )}
              </div>
              {week.map((cell, j) =>
                cell ? (
                  <div
                    key={j}
                    aria-label={`${cell.count} ${unit} on ${fmt(cell.date)}`}
                    className="group relative aspect-square w-full hover:z-20"
                  >
                    <div
                      className={`size-full rounded-[2px] transition-transform duration-150 ease-out group-hover:scale-150 ${LEVELS[level(cell.count)]}`}
                    />
                    <span
                      role="tooltip"
                      className={`pointer-events-none absolute bottom-full mb-2 translate-y-1 whitespace-nowrap ${side(i, weeks.length)} rounded-md border border-border bg-background px-2 py-1 text-xs text-foreground opacity-0 shadow-md transition duration-150 ease-out group-hover:translate-y-0 group-hover:opacity-100`}
                    >
                      <b className="font-medium">
                        {cell.count} {unit}
                      </b>
                      <span className="text-muted"> · {fmt(cell.date)}</span>
                    </span>
                  </div>
                ) : (
                  <div key={j} className="aspect-square w-full" />
                ),
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-end gap-1.5 text-[11px] text-muted">
        Less
        {LEVELS.map((c) => (
          <span key={c} className={`size-2.5 rounded-[2px] ${c}`} />
        ))}
        More
      </div>
    </div>
  );
}
