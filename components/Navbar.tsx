
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useTheme } from "@/components/ThemeProvider";


const links = [
  { title: "Home", href: "/" },
  { title: "Recipes", href: "/recipes" },
  { title: "Live Search", href: "/search" },
  { title: "Favorites", href: "/favorites" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="sticky top-0 z-20 border-b border-stone-200 bg-white/90 backdrop-blur dark:border-stone-800 dark:bg-stone-950/90">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4">

        
        <Link
          href="/"
          className="text-2xl font-black tracking-tight text-orange-600"
        >
          Recipe
          <span className="text-stone-900 dark:text-white">
            Hub
          </span>
        </Link>

        
        <div className="flex flex-wrap items-center gap-2">
          {links.map((link) => {
            const active =
              pathname === link.href ||
              (link.href !== "/" &&
                pathname.startsWith(link.href + "/"));

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-orange-600 text-white"
                    : "text-stone-600 hover:bg-orange-50 dark:text-stone-300 dark:hover:bg-stone-800"
                }`}
              >
                {link.title}
              </Link>
            );
          })}

        
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-full border border-stone-300 px-3 py-2 text-sm dark:border-stone-700"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </div>

      </div>
    </nav>
  );
}
