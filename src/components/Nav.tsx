"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#villas", label: "Villas" },
  { href: "#about", label: "About" },
  { href: "#areas", label: "Areas" },
];

const MOBILE_LINKS = [...NAV_LINKS, { href: "#enquire", label: "Enquire" }];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid
          ? "border-b border-border bg-background/95 backdrop-blur-sm"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      {/* Mobile bar: logo left, hamburger right */}
      <nav className="flex items-center justify-between px-6 py-5 sm:hidden">
        <a
          href="#"
          className={`font-display text-lg font-semibold tracking-[0.06em] transition-colors ${
            solid ? "text-foreground" : "text-white"
          }`}
        >
          Aegean Villas Collection
        </a>
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className={`flex h-11 w-11 items-center justify-center ${
            solid ? "text-foreground" : "text-white"
          }`}
        >
          {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {/* Desktop bar: links left, name + descriptor centered, CTA right */}
      <nav
        className={`hidden grid-cols-[1fr_auto_1fr] items-center gap-6 px-10 sm:grid ${
          solid ? "py-4" : "py-7"
        } transition-[padding] duration-300`}
      >
        <ul className="flex items-center gap-8 justify-self-start">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  solid
                    ? "text-foreground hover:text-accent-text"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-col items-center justify-self-center text-center">
          <a
            href="#"
            className={`font-display font-semibold tracking-[0.06em] transition-colors ${
              solid ? "text-lg text-foreground" : "text-xl text-white"
            }`}
          >
            Aegean Villas Collection
          </a>
          {!solid && (
            <p className="mt-1 max-w-xs text-xs leading-snug text-white/90">
              Twelve private villas across Limassol, Paphos, and the Troodos
              foothills.
            </p>
          )}
        </div>

        <div className="justify-self-end">
          <a
            href="#enquire"
            className={`inline-flex items-center border px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] transition-colors ${
              solid
                ? "border-foreground text-foreground hover:bg-foreground hover:text-background"
                : "border-white/70 text-white hover:bg-white hover:text-foreground"
            }`}
          >
            Plan Your Stay
          </a>
        </div>
      </nav>

      {menuOpen && (
        <ul
          id="mobile-nav"
          className="flex flex-col gap-1 border-t border-border bg-background px-4 py-4 sm:hidden"
        >
          {MOBILE_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block px-2 py-3 text-base font-medium text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
