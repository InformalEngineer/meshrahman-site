"use client";

import { useEffect, useState } from "react";
import { fetchPublicJobsSummary, type PublicJobsSummary } from "@/lib/publicJobs";

// Live element for the Public Jobs card. The numbers passed in were read at
// build time, so they are in the static HTML for crawlers and no-JS readers.
// After mount the card asks the job board once for fresher numbers. On any
// error it keeps what it has, quietly.
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Built by hand from UTC parts so the server and the browser print the same
// string, whatever locale or timezone either one is in.
function absoluteDate(iso: string) {
  const d = new Date(iso);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

function relativeTime(iso: string, now: number) {
  const minutes = Math.floor((now - Date.parse(iso)) / 60000);
  if (minutes < 0) return absoluteDate(iso);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  if (minutes < 60 * 48) return `${Math.floor(minutes / 60)} h ago`;
  return `${Math.floor(minutes / 1440)} d ago`;
}

const count = (n: number) => n.toLocaleString("en-CA");

export default function PublicJobsLive({ initial }: { initial: PublicJobsSummary }) {
  // `now` stays null until after mount, so the first client render matches the
  // static HTML (absolute date) and only then switches to "3 h ago".
  const [state, setState] = useState<{ data: PublicJobsSummary; now: number | null }>({
    data: initial,
    now: null,
  });

  useEffect(() => {
    let live = true;
    fetchPublicJobsSummary().then((fresh) => {
      if (live) setState((s) => ({ data: fresh ?? s.data, now: Date.now() }));
    });
    return () => {
      live = false;
    };
  }, []);

  const { data, now } = state;
  return (
    <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded border border-zinc-800 bg-zinc-800 font-mono text-xs sm:grid-cols-4">
      {[
        ["open jobs", count(data.openJobs)],
        ["employers hiring", count(data.employersHiring)],
        ["new this week", count(data.newThisWeek)],
      ].map(([k, v]) => (
        <div key={k} className="bg-zinc-950 px-3 py-2">
          <dt className="text-zinc-400">{k}</dt>
          <dd className="mt-0.5 tabular-nums text-accent">{v}</dd>
        </div>
      ))}
      <div className="bg-zinc-950 px-3 py-2">
        <dt className="text-zinc-400">updated</dt>
        <dd className="mt-0.5 text-accent">
          <time dateTime={data.updated}>
            {now === null ? absoluteDate(data.updated) : relativeTime(data.updated, now)}
          </time>
        </dd>
      </div>
    </dl>
  );
}
