import { cacheLife } from "next/cache";
import type { Day } from "@/lib/activity";
import { leetcodeFallback } from "@/data/leetcode-fallback";

export type LeetcodeStats = {
  username: string;
  solved: { all: number; easy: number; medium: number; hard: number };
  streak: number;
  activeDays: number;
  contest?: { rating: number; maxRating: number; attended: number; topPercentage: number };
  days: Day[];
};

const QUERY = `
  query userStats($username: String!) {
    matchedUser(username: $username) {
      submitStats {
        acSubmissionNum { difficulty count }
      }
      userCalendar {
        streak
        totalActiveDays
        submissionCalendar
      }
    }
    userContestRanking(username: $username) {
      rating
      attendedContestsCount
      topPercentage
    }
    userContestRankingHistory(username: $username) {
      attended
      rating
    }
  }
`;

export async function getLeetcodeStats(
  username: string,
): Promise<LeetcodeStats> {
  try {
    return await fetchLeetcodeStats(username);
  } catch (e) {
    console.error("LeetCode fetch failed:", e);
    return { ...leetcodeFallback, username };
  }
}

// Throws on failure so a bad response is never stored in the cache.
async function fetchLeetcodeStats(username: string): Promise<LeetcodeStats> {
  "use cache";
  cacheLife("hours");

  {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: `https://leetcode.com/u/${username}/`,
      },
      body: JSON.stringify({ query: QUERY, variables: { username } }),
    });
    if (!res.ok) throw new Error(`LeetCode responded ${res.status}`);

    const { data } = await res.json();
    const user = data?.matchedUser;
    if (!user) throw new Error("User not found in response");

    // solved counts by difficulty
    const count = (difficulty: string) =>
      user.submitStats.acSubmissionNum.find(
        (r: { difficulty: string }) => r.difficulty === difficulty,
      )?.count ?? 0;

    // submissionCalendar is a JSON string: { "<unix seconds>": count }
    const raw: Record<string, number> = JSON.parse(
      user.userCalendar.submissionCalendar,
    );
    const counts = new Map<string, number>();
    for (const [ts, n] of Object.entries(raw)) {
      const date = new Date(Number(ts) * 1000).toISOString().slice(0, 10);
      counts.set(date, (counts.get(date) ?? 0) + Number(n));
    }

    // fill the last 365 days so empty days show as empty squares
    const end = new Date();
    end.setUTCHours(0, 0, 0, 0);
    const days: Day[] = [];
    for (let i = 364; i >= 0; i--) {
      const d = new Date(end);
      d.setUTCDate(end.getUTCDate() - i);
      const date = d.toISOString().slice(0, 10);
      days.push({ date, count: counts.get(date) ?? 0 });
    }

    const c = data.userContestRanking;
    const history: { attended: boolean; rating: number }[] =
      data.userContestRankingHistory ?? [];
    const maxRating = c
      ? Math.max(
          c.rating,
          ...history.filter((h) => h.attended).map((h) => h.rating),
        )
      : 0;
    return {
      username,
      solved: {
        all: count("All"),
        easy: count("Easy"),
        medium: count("Medium"),
        hard: count("Hard"),
      },
      streak: user.userCalendar.streak ?? 0,
      activeDays: user.userCalendar.totalActiveDays ?? 0,
      contest: c
        ? {
            rating: c.rating,
            maxRating,
            attended: c.attendedContestsCount,
            topPercentage: c.topPercentage,
          }
        : undefined,
      days,
    };
  }
}