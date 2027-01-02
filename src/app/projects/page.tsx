import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { HomelabDiagram, TwoSiteDiagram } from "@/components/Diagrams";
import PublicJobsLive from "@/components/PublicJobsLive";
import {
  PUBLIC_JOBS_FALLBACK,
  fetchPublicJobsSummary,
  type PublicJobsSummary,
} from "@/lib/publicJobs";

export const metadata: Metadata = pageMeta({
  path: "/projects/",
  title: "Projects",
  description:
    "What Mesh Rahman has built and is building, each with the question that started it: a three-node home server cluster, a voice assistant on an unlocked Echo, a household arcade, a job board for Ontario public-sector work, a solar decision, a 2011 Toyota Sequoia, and an iPod Classic.",
});

// 01-PRD F4: each card carries a live element (demo, diagram, or clip).
// Diagrams are drawn in code from real build facts. A card with nothing real
// to show says what it is and links to the writing, no "queued" promises
// (a list of promises reads as a to-do list, audit 2026-10).
type Project = {
  id: string;
  title: string;
  status: "SHIPPED" | "RUNNING" | "IN PROGRESS";
  // The question that started it, and the honest answer so far.
  question: string;
  answer: string;
  body: string;
  visual?: React.ReactNode;
  link?: { href: string; label: string; external?: boolean };
};

// Journal voice (Mesh, 2027-01): each entry is the question I had, what I
// built to answer it, and where the answer stands. Projects only, nothing
// about family, money balances, the day job's internals, or where I live.
const buildProjects = (jobs: PublicJobsSummary): Project[] => [
  {
    id: "homelab",
    title: "Homelab: three mini PCs, one cluster",
    status: "RUNNING",
    question: "Can any one box die without the house noticing?",
    answer:
      "Mostly yes. Two surprise power cuts in November left three single-copy volumes faulted, and the storage system rebuilt all three on the next boot without losing anything. The thing I still have not fully fixed is the 2 AM backup, which still slows the cluster's database on some nights (much less than it used to).",
    body: "It started as one Lenovo box doing everything, which meant every update was a bet that the whole house loses if I'm wrong. Now it is three used Lenovo M710q mini PCs running Proxmox, with a Kubernetes (k3s) VM on each one, and every app is written down in Git so the cluster rebuilds itself from the repo. In August I pulled the power on one node on purpose, about two minutes of outage and it healed itself. The real test was not on purpose. On November 12 a brand new UPS cut its battery outlets twice in its first evening, no beep, no warning, and no log anywhere (I checked every machine, the journals just stop). A replacement went in the next day. In December I moved the NAS to RAID 5 on three 4 TB disks, took out seven apps I was not using, and turned the 55 pages of lab docs into a small website that shows when each page last changed, because a stale page looks exactly as trustworthy as a fresh one.",
    visual: <HomelabDiagram />,
    link: {
      href: "https://informalengineer.com/notes/",
      label: "lab notes on informalengineer.com ↗",
      external: true,
    },
  },
  {
    id: "woodhouse",
    title: "Woodhouse, the voice assistant",
    status: "RUNNING",
    question: "Can an old Amazon Echo answer to my own server instead of Amazon's?",
    answer:
      "The 2021 Echo Show 5, yes, it has been doing it since December 12. The 2017 Echo worked for about a day as a second one, then got very hot, crackled, and never started again (nobody knows why, but I did skip the multimeter check when I soldered the wires to it, so I have a suspect).",
    body: "I wanted anyone at home to be able to say what they want to watch and have it show up, without opening an app or knowing the media apps exist. The Echo Show 5 2nd gen can still be unlocked over USB (the 3rd gen can't), so it now runs LineageOS and talks to Home Assistant, with the speech-to-text and the voice running on the cluster, CPU only, about 2 GB of memory for all of it. It has its own wake word, \"Okay Woodhouse\". Say \"Woodhouse, ask Seerr to get Severance\" and season one starts downloading. Fixed phrases are answered inside the house. Anything free-form goes to a cloud model, which costs a fraction of a cent and a second or two, and that trade is the one part I am still thinking about.",
  },
  {
    id: "arcade",
    title: "The arcade",
    status: "RUNNING",
    question: "Could the puzzle apps on our phones be replaced with something that has no ads and no accounts?",
    answer:
      "Yes. The plan was four games. It is ten now, which is scope creep I have decided to call a success.",
    body: "A small web app that runs on the homelab and installs on a phone like an app. Seven of the games have a daily puzzle that is the same for everyone in the house (it turns over at midnight Toronto time), and there is a board showing who finished what today. There is a five-letter word game, a crossword, word search, sudoku, two kinds of solitaire, an alchemy game with 120 elements, a card game by a campfire, a little 3D theme park, and Alibi, a whodunit logic grid that I have not seen anywhere else. Every solitaire deal gets solved by a solver before it is offered, because an unwinnable daily is a bad way to start a morning. No login, on purpose.",
  },
  {
    id: "public-jobs",
    title: "Public Jobs",
    status: "RUNNING",
    question: "Why is there no one place to search public-sector jobs in Ontario?",
    answer:
      "Because 189 employers run on about two dozen different hiring systems, and 31 of them are plain web pages somebody updates by hand. Also, nobody posts a job on a Saturday.",
    body: "I built a job board for public-sector work in the GTA and southern Ontario (anything within about five hours of Toronto, and two thirds of the jobs turn out to be in the GTA). It reads 189 career sites four times a day, the cities, regions, hospitals, colleges, universities, transit, utilities and police, and it lists 89 more by link only, because their sites ask bots to stay out. Every posting links back to the employer, so you still apply on their site. It runs on the same free Cloudflare setup as this site, so it also costs $0 a month, and it has no accounts and no tracking.",
    // Numbers are read at build time (so they are in the static HTML) and
    // refreshed once in the browser. Not the Phase 3 homelab widget.
    visual: <PublicJobsLive initial={jobs} />,
    link: {
      href: "https://publicjobs.meshrahman.com/",
      label: "publicjobs.meshrahman.com ↗",
      external: true,
    },
  },
  {
    id: "solar",
    title: "Solar, a battery, and GridWatch",
    status: "IN PROGRESS",
    question: "Is solar with a battery worth it here, or am I just annoyed at the flickers?",
    answer:
      "Still open, and that is on purpose. I want a year of real outage data before I decide, so the verdict is due in spring 2027.",
    body: "The power flickers often enough where I live that it turned into a project. The numbers I worked out for a system that could carry the important stuff through an outage ran from about $19,000 CAD for an EcoFlow setup to $29,500 CAD with a licensed installer, and that one is after a rebate of up to $9,500 that you only get if you don't install it yourself (which is exactly the part I wanted to do). The other thing I learned is that a $400 to $800 UPS fixes the flickers for about 4% of the price of the kit I was looking at, so the battery only earns its money in outages that last hours. To find out how often those really happen, I built GridWatch, a small dashboard that reads the grid operator's public data and the local outage map and turns it into one sentence with a number in it: buy, or don't.",
  },
  {
    id: "sequoia",
    title: "2011 Toyota Sequoia",
    status: "IN PROGRESS",
    question: "What is actually wrong with the 4WD?",
    answer:
      "Still open. Two mechanics said the diff lock switch. Unplugging it cleared the traction warnings, but the 4HI light still flashes after a drive, so now I suspect the transfer case actuator motor.",
    body: "I bought it for $14,500 CAD with 195,000 km on it, and I saw the red flags, I want to be clear that I saw them. Since then I have done most of the work myself: a full maintenance audit (plugs, fluids, brake lines, suspension), an Eibach Pro-Truck Stage 1 lift (+1.8 inches front, +1.0 rear, bought from a Canadian distributor on purpose), and a power steering hard line that was leaking and that I could not fix alone, so a hydraulic hose shop made the new lines. I have Toyota's Techstream software and a clamp meter now, which is either the start of knowing what I'm doing or the start of a much longer video.",
    visual: (
      <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded border border-zinc-800 bg-zinc-800 font-mono text-xs sm:grid-cols-4">
        {[
          ["paid", "$14,500 CAD"],
          ["in USD", "~$10,500"],
          ["odometer", "195,000 km"],
          ["lift", "+1.8 in / +1.0 in"],
        ].map(([k, v]) => (
          <div key={k} className="bg-zinc-950 px-3 py-2">
            <dt className="text-zinc-400">{k}</dt>
            <dd className="mt-0.5 text-accent">{v}</dd>
          </div>
        ))}
      </dl>
    ),
  },
  {
    id: "ipod",
    title: "iPod Classic restore",
    status: "IN PROGRESS",
    question: "How much is a broken PSP worth?",
    answer:
      "One iPod Classic 7th gen that says 160 GB on the back and has a 30 GB drive inside, one working earbud channel, and Rockbox already installed by somebody before me.",
    body: "I traded a broken PSP for it and the seller did not lie, exactly. When I opened it the storage was a 30 GB hard drive that is not the original, the headphone output only plays on one side, and the case was bulging, which I assumed was a swollen battery (it was bent clips from someone's earlier attempt to open it). The plan is flash storage, a new battery, a new front and back, and fixing the audio, for about $150 CAD in parts. I dropped USB-C and Bluetooth from the plan early, which saved money and at least one weekend.",
  },
  {
    id: "publishing",
    title: "The $0 a month publishing setup",
    status: "SHIPPED",
    question: "Do I really need to pay every month to have a blog?",
    answer: "No. It has cost $0 a month since July 2026.",
    body: "Two static sites and a redirect worker, deployed from git to Cloudflare's free tier. It replaced a $12 USD a month Ghost server that billed me for four years whether I wrote anything or not (about $790 CAD in total, a lot of it for guilt). Every old URL from the last 13 years still lands somewhere sensible.",
    visual: <TwoSiteDiagram />,
    link: { href: "/essays/zero-dollar-website/", label: "read the story" },
  },
];

const badgeStyles: Record<string, string> = {
  SHIPPED: "bg-accent text-zinc-950",
  RUNNING: "border border-accent/50 text-accent",
  "IN PROGRESS": "border border-zinc-600 text-zinc-300",
};

export default async function Projects() {
  // Runs during the static export. A failed or slow fetch falls back to the
  // snapshot, so the build never depends on the job board being up.
  const projects = buildProjects((await fetchPublicJobsSummary()) ?? PUBLIC_JOBS_FALLBACK);
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Projects</h1>
      <p className="mt-3 max-w-xl text-zinc-300">
        Every one of these started with a question I could not stop thinking
        about. Here is the question, what I built to answer it, and where the
        answer stands today. IN PROGRESS means I am still in the middle of it,
        and the answers that are still open say so.
      </p>
      <div className="mt-10 space-y-5">
        {projects.map((p) => (
          <article
            key={p.id}
            id={p.id}
            className="scroll-mt-24 rounded-lg border border-zinc-800 p-5 transition-colors hover:border-zinc-700"
          >
            <div className="flex flex-wrap items-baseline gap-3">
              <h2 className="font-medium text-zinc-100">{p.title}</h2>
              <span className={`rounded px-2 py-0.5 font-mono text-xs ${badgeStyles[p.status]}`}>
                {p.status}
              </span>
            </div>
            <dl className="mt-3 space-y-2 border-l-2 border-accent/60 pl-3 text-sm">
              <div>
                <dt className="font-mono text-xs text-zinc-400">the question</dt>
                <dd className="text-zinc-100">{p.question}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-zinc-400">the answer so far</dt>
                <dd className="leading-relaxed text-zinc-300">{p.answer}</dd>
              </div>
            </dl>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">{p.body}</p>
            {p.visual}
            {p.link &&
              (p.link.external ? (
                <a
                  href={p.link.href}
                  className="mt-4 inline-block font-mono text-xs text-accent hover:underline"
                >
                  {p.link.label}
                </a>
              ) : (
                <Link
                  href={p.link.href}
                  className="mt-4 inline-block font-mono text-xs text-accent hover:underline"
                >
                  {p.link.label} →
                </Link>
              ))}
          </article>
        ))}
      </div>
    </main>
  );
}
