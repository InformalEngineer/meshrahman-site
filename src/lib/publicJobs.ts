// Public Jobs (publicjobs.meshrahman.com) publishes a small summary file.
// It is CORS-open and cached for 10 minutes. The projects page reads it at
// build time and PublicJobsLive refreshes it once in the browser.
export const PUBLIC_JOBS_SUMMARY_URL = "https://publicjobs.meshrahman.com/summary.json";

export type PublicJobsSummary = {
  openJobs: number;
  employersHiring: number;
  newThisWeek: number;
  updated: string; // ISO 8601
};

// Snapshot from 9 Dec 2026. Used when the build-time fetch fails, so a bad
// network never breaks the build.
export const PUBLIC_JOBS_FALLBACK: PublicJobsSummary = {
  openJobs: 3842,
  employersHiring: 157,
  newThisWeek: 925,
  updated: "2026-12-09T01:21:00.000Z",
};

const isCount = (n: unknown): n is number =>
  typeof n === "number" && Number.isFinite(n) && n >= 0;

// Only a reply that says it is Public Jobs and has sane numbers is accepted.
export function parsePublicJobsSummary(data: unknown): PublicJobsSummary | null {
  if (typeof data !== "object" || data === null) return null;
  const d = data as Record<string, unknown>;
  if (d.site !== "public-jobs") return null;
  if (!isCount(d.openJobs) || !isCount(d.employersHiring) || !isCount(d.newThisWeek)) return null;
  if (typeof d.updated !== "string" || Number.isNaN(Date.parse(d.updated))) return null;
  return {
    openJobs: d.openJobs,
    employersHiring: d.employersHiring,
    newThisWeek: d.newThisWeek,
    updated: d.updated,
  };
}

export async function fetchPublicJobsSummary(): Promise<PublicJobsSummary | null> {
  try {
    const res = await fetch(PUBLIC_JOBS_SUMMARY_URL, { signal: AbortSignal.timeout(5000) });
    if (!res.ok) return null;
    return parsePublicJobsSummary(await res.json());
  } catch {
    return null;
  }
}
