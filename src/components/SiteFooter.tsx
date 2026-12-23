import Link from "next/link";
import NewsletterCTA from "./NewsletterCTA";
import DialUpStatus from "./DialUpStatus";

const siteLinks = [
  { href: "/essays/", label: "Essays" },
  { href: "/projects/", label: "Projects" },
  { href: "/now/", label: "Now" },
  { href: "/reading/", label: "Reading" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

export default function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-zinc-800">
      <div className="mx-auto max-w-3xl px-6 py-10">
        <NewsletterCTA />
        <div className="mt-10 grid gap-8 sm:grid-cols-[1fr_auto_auto]">
          <p className="max-w-md text-xs leading-relaxed text-subtle">
            Mesh Rahman. Infrastructure program manager (P.Eng, PMP) by day,
            professional tinkerer the rest of the time. The technical guides
            live at{" "}
            <a
              href="https://informalengineer.com"
              className="text-zinc-400 underline underline-offset-2 transition-colors hover:text-accent"
            >
              informalengineer.com
            </a>
            .
          </p>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8">
            {siteLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-1.5 text-xs text-subtle transition-colors hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <p className="font-mono text-xs text-subtle">
            <a
              href="https://publicjobs.meshrahman.com/"
              className="inline-block py-1.5 transition-colors hover:text-accent"
            >
              Public Jobs
            </a>{" "}
            ·{" "}
            <a
              href="https://github.com/InformalEngineer"
              className="inline-block py-1.5 transition-colors hover:text-accent"
            >
              GitHub
            </a>{" "}
            ·{" "}
            <a
              href="mailto:MeshaelR@gmail.com"
              className="inline-block py-1.5 transition-colors hover:text-accent"
            >
              Email
            </a>{" "}
            ·{" "}
            <a href="/feed.xml" className="inline-block py-1.5 transition-colors hover:text-accent">
              RSS
            </a>
          </p>
        </div>
        <DialUpStatus />
      </div>
    </footer>
  );
}
