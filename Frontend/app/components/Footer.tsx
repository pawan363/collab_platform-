export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterProps {
  brandName?: string;
  tagline?: string;
  links?: FooterLink[];
  copyright?: string;
}

const DEFAULT_FOOTER_LINKS: FooterLink[] = [
  { label: "Workspaces", href: "#workspaces" },
  { label: "Roadmaps", href: "#roadmaps" },
  { label: "Privacy", href: "#privacy" },
  { label: "Terms", href: "#terms" },
];

export function Footer({
  brandName = "Collab Platform",
  tagline = "Shared documents and project roadmaps",
  links = DEFAULT_FOOTER_LINKS,
  copyright = "© 2027 Collab Platform. All rights reserved.",
}: FooterProps) {
  return (
    <footer className="w-full border-t border-neutral-200 bg-[#FCE883]/20">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
        {/* Left: Brand & Copyright */}
        <div className="space-y-1">
          <p className="text-sm font-semibold text-neutral-900">{brandName}</p>
          <p className="text-xs text-neutral-500">{tagline}</p>
          <p className="pt-1 text-xs text-neutral-400">{copyright}</p>
        </div>

        {/* Center: Links */}
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-5">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs text-neutral-600 transition-colors hover:text-[#069494]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Social Icons */}
        <div className="flex items-center gap-3">
          <a
            href="#github"
            aria-label="GitHub"
            className="flex h-8 w-8 items-center justify-center rounded border border-neutral-300 bg-white text-neutral-600 transition-colors hover:border-[#069494] hover:bg-[#069494] hover:text-white"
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
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </svg>
          </a>
          <a
            href="#twitter"
            aria-label="X (Twitter)"
            className="flex h-8 w-8 items-center justify-center rounded border border-neutral-300 bg-white text-neutral-600 transition-colors hover:border-[#069494] hover:bg-[#069494] hover:text-white"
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
              <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
            </svg>
          </a>
          <a
            href="#linkedin"
            aria-label="LinkedIn"
            className="flex h-8 w-8 items-center justify-center rounded border border-neutral-300 bg-white text-neutral-600 transition-colors hover:border-[#069494] hover:bg-[#069494] hover:text-white"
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
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
