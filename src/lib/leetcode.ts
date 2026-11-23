import type { Contribution } from "@/components/ui/github-activity";

function getActivityLevel(count: number): Contribution["level"] {
  if (count === 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

export function getLeetCodeContributions(calendar: string): Contribution[] {
  const activity = JSON.parse(calendar || "{}") as Record<string, number>;

  const activityMap: Record<string, number> = {};

  Object.entries(activity).forEach(([timestamp, count]) => {
    const date = new Date(Number(timestamp) * 1000);
    const key = date.toISOString().slice(0, 10);

    activityMap[key] = (activityMap[key] ?? 0) + count;
  });

  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);

  const startDate = new Date(today);
  startDate.setUTCDate(today.getUTCDate() - today.getUTCDay() - 364);

  const totalDays =
    Math.floor((today.getTime() - startDate.getTime()) / 86400000) + 1;

  return Array.from({ length: totalDays }, (_, index) => {
    const date = new Date(startDate);
    date.setUTCDate(startDate.getUTCDate() + index);

    const key = date.toISOString().slice(0, 10);
    const count = activityMap[key] ?? 0;

    return {
      date: key,
      count,
      level: getActivityLevel(count),
    };
  });
}
