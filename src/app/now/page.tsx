import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/now/",
  title: "Now",
  description:
    "What Mesh Rahman is building and testing this month: the homelab, a voice assistant on an unlocked Echo, the Sequoia's 4WD, and the solar decision.",
});

// Update monthly (05-content §3). Keep it honest: what is actually on the
// bench right now, one line each.
const updated = "2027-01";

const items = [
  {
    label: "The homelab",
    note: "in a security and recovery phase, which is the boring phase that decides whether the fun phases survive. Next is an encrypted removable drive for the backups. The cloud copy I designed (about 105 GB, around $2 to $3 CAD a month) waits behind it.",
  },
  {
    label: "Woodhouse",
    note: "down to one Echo after the 2017 one overheated on New Year's Eve. The Echo Show keeps working, and what I would do differently next time is written down (take the soldered wires off before closing the case, and measure for shorts first).",
  },
  {
    label: "The Sequoia",
    note: "still flashing 4HI after a drive. My suspect is the transfer case actuator. Also still hunting for 275/70R18 tires.",
  },
  {
    label: "The solar question",
    note: "the plan is to decide in spring 2027, with a year of outage numbers behind the answer.",
  },
  {
    label: "These two sites",
    note: "rewritten this month to read more like my notebook, with the question behind each project and where the answer stands.",
  },
];

export default function Now() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Now</h1>
      <p className="mt-2 font-mono text-xs text-subtle">updated {updated}</p>
      <ul className="mt-10 space-y-6">
        {items.map((item) => (
          <li key={item.label} className="border-l-2 border-accent pl-4">
            <p className="font-medium text-zinc-100">{item.label}</p>
            <p className="mt-1 text-sm leading-relaxed text-zinc-400">{item.note}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
