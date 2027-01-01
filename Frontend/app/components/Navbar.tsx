import { useState } from "react";

export interface NavLink {
  label: string;
  href: string;
}

export interface NavbarProps {
  brandName?: string;
  links?: NavLink[];
  onProfileClick?: () => void;
}

const DEFAULT_LINKS: NavLink[] = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Workspaces", href: "#workspaces" },
  { label: "AI Roadmaps", href: "#roadmaps" },
  { label: "Log in", href: "#login" },
];

export function Navbar({
  brandName = "Collab Platform",
  links = DEFAULT_LINKS,
  onProfileClick,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full border-b border-neutral-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Left: Logo / App Name */}
        <a
          href="/"
          className="flex items-center gap-2.5 text-neutral-900 no-underline"
        >
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center rounded border border-[#069494] bg-[#069494] text-xs font-bold text-white"
          >
            CP
          </span>
          <span className="text-sm font-semibold tracking-tight">
            {brandName}
          </span>
        </a>

        {/* Center/Right: Navigation Links (Desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-neutral-600 transition-colors hover:text-[#069494]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Profile & Mobile Menu Icons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onProfileClick}
            aria-label="User profile"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-[#FFC0CB] bg-white text-[#069494] transition-colors hover:bg-[#FFC0CB]/20"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-neutral-300 bg-white text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-900 md:hidden"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {menuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-neutral-200 bg-neutral-50 px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded px-2 py-1.5 text-sm text-neutral-700 hover:bg-neutral-200/60 hover:text-neutral-900"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
