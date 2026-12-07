"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Katalog Kuliner" },
  { href: "/inspirasi", label: "Inspirasi Resep (API Publik)" },
  { href: "/api/menu", label: "JSON API" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="border-b border-stone-200 bg-white">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex min-h-14 w-full max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3 sm:px-8"
      >
        <Link href="/" className="flex items-center gap-2.5 font-bold text-stone-900">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-stone-900 text-sm text-white">
            D
          </span>
          <span>Dapur Jelajah</span>
        </Link>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-stone-600 sm:text-sm">
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`py-1 transition hover:text-stone-950 ${
                  active
                    ? "text-stone-950 underline decoration-2 underline-offset-4"
                    : ""
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
