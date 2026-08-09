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

        <div className="flex items-center gap-3">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Aegean Villas Collection on Instagram"
            className="transition-opacity hover:opacity-75"
          >
            <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
              <defs>
                <linearGradient id="ig-gradient" x1="7" y1="23" x2="23" y2="7" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FEDA75" />
                  <stop offset="35%" stopColor="#D62976" />
                  <stop offset="65%" stopColor="#962FBF" />
                  <stop offset="100%" stopColor="#4F5BD5" />
                </linearGradient>
              </defs>
              <circle cx="15" cy="15" r="14" fill="none" stroke="#DDD6C8" strokeWidth="1.2" />
              <rect
                x="9.5"
                y="9.5"
                width="11"
                height="11"
                rx="3.2"
                fill="none"
                stroke="url(#ig-gradient)"
                strokeWidth="1.5"
              />
              <circle cx="15" cy="15" r="3" fill="none" stroke="url(#ig-gradient)" strokeWidth="1.5" />
              <circle cx="18.3" cy="11.7" r="0.9" fill="url(#ig-gradient)" />
            </svg>
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Aegean Villas Collection on Facebook"
            className="transition-opacity hover:opacity-75"
          >
            <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
              <circle cx="15" cy="15" r="14" fill="none" stroke="#DDD6C8" strokeWidth="1.2" />
              <path
                d="M17 10.3h-1.4c-.9 0-1.2.4-1.2 1.2v1.9h2.5l-.3 2.3h-2.2V21h-2.4v-5.3h-1.8v-2.3h1.8v-2.1c0-1.8 1.1-3.2 3-3.2H17v2.2z"
                fill="#1877F2"
              />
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
