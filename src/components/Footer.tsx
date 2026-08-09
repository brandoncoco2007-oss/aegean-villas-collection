const QUICK_LINKS = [
  { href: "/#villas", label: "Villas" },
  { href: "/#about", label: "About" },
  { href: "/#areas", label: "Areas" },
  { href: "/#enquire", label: "Enquire" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-14 sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-display text-lg font-semibold text-foreground">
            Aegean Villas Collection
          </p>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">
            Limassol, Cyprus.
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-muted-foreground hover:text-accent-text"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/privacy/"
                className="text-muted-foreground hover:text-accent-text"
              >
                Privacy Policy
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Aegean Villas Collection on Instagram"
            className="text-foreground transition-colors hover:text-accent-text"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Aegean Villas Collection on Facebook"
            className="text-foreground transition-colors hover:text-accent-text"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h2.6l.4-4h-3V7a1 1 0 0 1 1-1h2z" />
            </svg>
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; 2026 Aegean Villas Collection. All rights reserved.</p>
        <p>Website by Brandon</p>
      </div>
    </footer>
  );
}
