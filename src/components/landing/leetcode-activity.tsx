import Link from "next/link";
import { connection } from "next/server";

import GitHubActivity from "@/components/ui/github-activity";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";

import { getLeetCodeStats } from "@/lib/leetcode-api";
import { getLeetCodeContributions } from "@/lib/leetcode";

const USERNAME = "coder_nik01";

export async function LeetCodeActivity() {
  await connection();

  try {
    const user = await getLeetCodeStats(USERNAME);

    const contributions = getLeetCodeContributions(
      user.userCalendar.submissionCalendar,
    );

    return (
      <Container>
        <SectionHeading title="LeetCode Activity" uppercase className="ml-2" />

        <div className="mt-4 w-full overflow-x-auto">
          <GitHubActivity
            contributions={contributions}
            accent={["#9be9a8", "#40c463", "#30a14e", "#216e39"]}
            showMonths
            months={12}
            cellSize={12}
          />
        </div>

        <Link
          href={`https://leetcode.com/u/${USERNAME}/`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 ml-2 inline-block text-[11px] text-secondary transition-colors hover:text-foreground"
        >
          @{USERNAME}
        </Link>
      </Container>
    );
  } catch (error) {
    console.error("LeetCode Activity Error:", error);

    return (
      <Container>
        <SectionHeading title="LeetCode Activity" uppercase className="ml-2" />

        <Link
          href={`https://leetcode.com/u/${USERNAME}/`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 ml-2 inline-block text-[11px] text-secondary transition-colors hover:text-foreground"
        >
          Visit @{USERNAME} on LeetCode ↗
        </Link>
      </Container>
    );
  }
}

export function LeetCodeFallback() {
  return (
    <div className="animate-pulse rounded-xl p-6">
      <div className="h-5 w-40 rounded bg-muted" />
      <div className="mt-6 h-24 rounded bg-muted" />
    </div>
  );
}
