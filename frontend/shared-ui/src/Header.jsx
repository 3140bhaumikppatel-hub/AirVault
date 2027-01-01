import { useEffect, useState } from "react";
import PropTypes from "prop-types";

export default function Header({ logo, links = [], phoneLabel = "Call us", phoneHref = "tel:", stickyCallLabel = "Call now", onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("airvault_theme");
    return saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("airvault_theme", darkMode ? "dark" : "light");
  }, [darkMode]);
  const navigate = (event, href) => {
    if (onNavigate) { event.preventDefault(); onNavigate(href); }
    setMenuOpen(false);
  };
  return (
    <>
      <header className="av-glass sticky top-0 z-40 border-b border-white/60 shadow-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="/" onClick={(event) => navigate(event, "/")} className="text-xl font-black text-teal-900 transition hover:scale-105">{logo ?? <>Air<span className="text-teal-600">Vault</span></>}</a>
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
            {links.map((link) => <a key={`${link.href}-${link.label}`} href={link.href} onClick={(event) => navigate(event, link.href)} className="relative text-sm font-semibold text-slate-700 transition after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-0 after:bg-teal-600 after:transition-all hover:text-teal-700 hover:after:w-full">{link.label}</a>)}
          </nav>
          <div className="hidden items-center gap-2 md:flex">
            <button type="button" aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"} onClick={() => setDarkMode((value) => !value)} className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white/80 text-lg text-slate-700 transition hover:-translate-y-0.5 hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-900 dark:text-amber-300">{darkMode ? "☀" : "☾"}</button>
            <a href={phoneHref} className="group inline-flex min-h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-teal-700 to-cyan-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-teal-900/20 transition hover:-translate-y-0.5 hover:shadow-xl">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 transition group-hover:rotate-12" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.12.9.32 1.78.59 2.63a2 2 0 01-.45 2.11L8 9.71a16 16 0 006 6l1.25-1.25a2 2 0 012.11-.45c.85.27 1.73.47 2.63.59A2 2 0 0122 16.92z" />
              </svg>
              {phoneLabel}
            </a>
          </div>
          <div className="flex items-center gap-2 md:hidden">
            <button type="button" aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"} onClick={() => setDarkMode((value) => !value)} className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white/80 text-lg text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-amber-300">{darkMode ? "☀" : "☾"}</button>
            <button type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)} className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 dark:text-slate-200 md:hidden">☰</button>
          </div>
        </div>
        {menuOpen && <nav aria-label="Mobile navigation" className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">{links.map((link) => <a key={`${link.href}-${link.label}`} href={link.href} onClick={(event) => navigate(event, link.href)} className="block rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-teal-50">{link.label}</a>)}        <a href={phoneHref} className="mt-2 flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-700 to-cyan-600 px-4 py-2 text-sm font-semibold text-white">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.12.9.32 1.78.59 2.63a2 2 0 01-.45 2.11L8 9.71a16 16 0 006 6l1.25-1.25a2 2 0 012.11-.45c.85.27 1.73.47 2.63.59A2 2 0 0122 16.92z" /></svg>
          {phoneLabel}
        </a></nav>}
      </header>
      <a href={phoneHref} aria-label={stickyCallLabel} className="fixed bottom-4 right-4 z-30 inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-r from-teal-700 to-cyan-600 px-5 py-3 text-sm font-bold text-white shadow-xl shadow-teal-900/30 hover:-translate-y-0.5 md:hidden">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.12.9.32 1.78.59 2.63a2 2 0 01-.45 2.11L8 9.71a16 16 0 006 6l1.25-1.25a2 2 0 012.11-.45c.85.27 1.73.47 2.63.59A2 2 0 0122 16.92z" /></svg>
        {stickyCallLabel}
      </a>
    </>
  );
}

Header.propTypes = {
  logo: PropTypes.node,
  links: PropTypes.arrayOf(PropTypes.shape({ label: PropTypes.string.isRequired, href: PropTypes.string.isRequired })),
  phoneLabel: PropTypes.string,
  phoneHref: PropTypes.string,
  stickyCallLabel: PropTypes.string,
  onNavigate: PropTypes.func,
};
