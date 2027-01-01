import { useState } from "react";
import PropTypes from "prop-types";

export default function Header({
  logo,
  links = [],
  phoneLabel = "Call us",
  phoneHref = "tel:",
  stickyCallLabel = "Call now",
  onNavigate,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavigate = (event, href) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(href);
    }
    setMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="/" onClick={(event) => handleNavigate(event, "/")} className="flex items-center">
            {logo ?? (
              <span className="text-xl font-black tracking-tight text-airvault-900">
                Air<span className="text-airvault-500">Vault</span>
              </span>
            )}
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
            {links.map((link) => (
              <a
                key={`${link.href}-${link.label}`}
                href={link.href}
                onClick={(event) => handleNavigate(event, link.href)}
                className="text-sm font-semibold text-slate-700 transition hover:text-airvault-600"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <a
              href={phoneHref}
              className="inline-flex min-h-11 items-center rounded-lg bg-airvault-600 px-4 py-2 text-sm font-semibold text-white hover:bg-airvault-700"
            >
              {phoneLabel}
            </a>
          </div>

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-airvault-500 md:hidden"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <nav aria-label="Mobile navigation" className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
            <div className="flex flex-col">
              {links.map((link) => (
                <a
                  key={`${link.href}-${link.label}`}
                  href={link.href}
                  onClick={(event) => handleNavigate(event, link.href)}
                  className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-airvault-50 hover:text-airvault-700"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={phoneHref}
                className="mt-2 inline-flex min-h-11 items-center justify-center rounded-lg bg-airvault-600 px-4 py-2 text-sm font-semibold text-white"
              >
                {phoneLabel}
              </a>
            </div>
          </nav>
        )}
      </header>

      <a
        href={phoneHref}
        aria-label={stickyCallLabel}
        className="fixed bottom-4 right-4 z-30 inline-flex min-h-12 items-center gap-2 rounded-full bg-airvault-600 px-5 py-3 text-sm font-bold text-white shadow-lg hover:bg-airvault-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-airvault-500 focus-visible:ring-offset-2 md:hidden"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.12.9.32 1.78.59 2.63a2 2 0 01-.45 2.11L8 9.71a16 16 0 006 6l1.25-1.25a2 2 0 012.11-.45c.85.27 1.73.47 2.63.59A2 2 0 0122 16.92z" />
        </svg>
        {stickyCallLabel}
      </a>
    </>
  );
}

Header.propTypes = {
  logo: PropTypes.node,
  links: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
    }),
  ),
  phoneLabel: PropTypes.string,
  phoneHref: PropTypes.string,
  stickyCallLabel: PropTypes.string,
  onNavigate: PropTypes.func,
};
