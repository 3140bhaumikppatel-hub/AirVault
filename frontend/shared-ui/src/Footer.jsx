import PropTypes from "prop-types";

export default function Footer({ brand = "AirVault", address = "Guildford, NSW 2161", abn = "ABN: To be confirmed", phoneLabel = "Call Advanced Air Parts", phoneHref = "tel:", links = [] }) {
  return (
    <footer className="relative overflow-hidden bg-slate-950 text-white">
      <div className="av-pulse-soft absolute -right-32 -top-32 h-80 w-80 rounded-full bg-teal-500/20 blur-3xl" />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
        <div><p className="text-xl font-black">{brand}</p><p className="mt-3 max-w-sm text-sm leading-6 text-teal-100">Residential, commercial and industrial HVAC spare parts for licensed Australian tradespeople.</p></div>
        <div><h2 className="text-sm font-bold uppercase tracking-wider text-teal-100">Guildford details</h2><address className="mt-3 not-italic text-sm leading-6">Advanced Air Parts Pty Ltd<br />{address}<br />{abn}</address><a href={phoneHref} className="mt-3 inline-flex items-center gap-2 rounded-lg border border-teal-300/20 bg-teal-300/10 px-3 py-2 text-sm font-semibold text-teal-100 transition hover:bg-teal-300/20 hover:text-white"><svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.12.9.32 1.78.59 2.63a2 2 0 01-.45 2.11L8 9.71a16 16 0 006 6l1.25-1.25a2 2 0 012.11-.45c.85.27 1.73.47 2.63.59A2 2 0 0122 16.92z" /></svg>{phoneLabel}</a></div>
        <div><h2 className="text-sm font-bold uppercase tracking-wider text-teal-100">Quick links</h2><nav aria-label="Footer navigation" className="mt-3 flex flex-col gap-2">{links.map((link) => <a key={`${link.href}-${link.label}`} href={link.href} className="text-sm hover:text-teal-100">{link.label}</a>)}</nav></div>
      </div>
      <div className="border-t border-white/10"><p className="mx-auto max-w-7xl px-4 py-4 text-xs text-teal-100 sm:px-6 lg:px-8">© {new Date().getFullYear()} Advanced Air Parts Pty Ltd. All rights reserved.</p></div>
    </footer>
  );
}

Footer.propTypes = {
  brand: PropTypes.string,
  address: PropTypes.string,
  abn: PropTypes.string,
  phoneLabel: PropTypes.string,
  phoneHref: PropTypes.string,
  links: PropTypes.arrayOf(PropTypes.shape({ label: PropTypes.string.isRequired, href: PropTypes.string.isRequired })),
};
