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
            className="opacity-90 transition-opacity hover:opacity-100"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <defs>
                <linearGradient id="ig-gradient" x1="0" y1="24" x2="24" y2="0">
                  <stop offset="0%" stopColor="#FEDA75" />
                  <stop offset="35%" stopColor="#D62976" />
                  <stop offset="65%" stopColor="#962FBF" />
                  <stop offset="100%" stopColor="#4F5BD5" />
                </linearGradient>
              </defs>
              <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="url(#ig-gradient)" />
              <circle cx="12" cy="12" r="5" fill="none" stroke="#fff" strokeWidth="1.7" />
              <circle cx="17.3" cy="6.7" r="1.1" fill="#fff" />
            </svg>
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Aegean Villas Collection on Facebook"
            className="opacity-90 transition-opacity hover:opacity-100"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="10.5" fill="#1877F2" />
              <path
                d="M15 8.5h-1.5c-.5 0-1 .4-1 1V11h2.4l-.3 2.5H12.5V19h-2.5v-5.5H8V11h2V9.2C10 7.2 11.3 6 13.2 6H15v2.5z"
                fill="#fff"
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
