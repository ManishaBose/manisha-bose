import type { LeetcodeStats } from "@/lib/leetcode";

export const leetcodeFallback: LeetcodeStats = {
  username: "",
  solved: { all: 0, easy: 0, medium: 0, hard: 0 }, // TODO: your last known totals
  streak: 0,
  activeDays: 0,
  days: [], // empty = heatmap is hidden
};