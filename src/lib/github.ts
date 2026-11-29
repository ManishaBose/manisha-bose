import type { Day } from "@/lib/activity";

export type GithubActivity = { total: number; days: Day[] };

const QUERY = `
  query ($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays { date contributionCount }
          }
        }
      }
    }
  }
`;

type ApiDay = { date: string; contributionCount: number };

export async function getGithubActivity(
  login: string,
): Promise<GithubActivity | null> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: QUERY, variables: { login } }),
      next: { revalidate: 3600 }, // refresh at most once an hour
    });
    if (!res.ok) throw new Error(`GitHub responded ${res.status}`);

    const json = await res.json();
    const calendar =
      json?.data?.user?.contributionsCollection?.contributionCalendar;
    if (!calendar) throw new Error("No contribution calendar in response");

    const days: Day[] = calendar.weeks.flatMap(
      (w: { contributionDays: ApiDay[] }) =>
        w.contributionDays.map((d) => ({
          date: d.date,
          count: d.contributionCount,
        })),
    );
    return { total: calendar.totalContributions, days };
  } catch (e) {
    console.error("GitHub fetch failed:", e);
    return null;
  }
}