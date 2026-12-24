"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/essays/", label: "Essays" },
  { href: "/projects/", label: "Projects" },
  { href: "/now/", label: "Now" },
  { href: "/reading/", label: "Reading" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    // Under md: brand + sibling button on row one, nav as a swipeable row
    // underneath. From md up the whole header is one row and sticky.
    <header className="top-0 z-40 border-b border-zinc-800/80 bg-[#0c0c0e]/85 backdrop-blur md:sticky">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-x-5 px-6 pt-4 md:flex-nowrap md:pb-4">
        <Link
          href="/"
          className="shrink-0 whitespace-nowrap font-mono text-sm text-accent transition-opacity hover:opacity-80"
        >
          mesh rahman
        </Link>
        <a
          href="https://informalengineer.com"
          className="ml-auto shrink-0 whitespace-nowrap rounded border border-zinc-700 px-3 py-1 font-mono text-xs text-zinc-300 transition-colors hover:border-accent hover:text-accent md:order-last"
        >
          Informal Engineer ↗
        </a>
        <nav
          aria-label="Main"
          className="-mx-6 mt-2 flex w-[calc(100%+3rem)] gap-x-5 overflow-x-auto px-6 pt-1 pb-2.5 text-sm [scrollbar-width:none] md:mx-0 md:mt-0 md:w-auto md:gap-x-4 md:overflow-visible md:p-0"
        >
          {nav.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`shrink-0 py-1 ${
                  active
                    ? "text-zinc-100 underline decoration-accent decoration-2 underline-offset-8"
                    : "text-zinc-400 transition-colors hover:text-zinc-100"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
