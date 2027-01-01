import PropTypes from "prop-types";

export default function Footer({
  brand = "AirVault",
  address = "Guildford, NSW 2161",
  abn = "ABN: To be confirmed",
  phoneLabel = "Call Advanced Air Parts",
  phoneHref = "tel:",
  links = [],
}) {
  return (
    <footer className="bg-airvault-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="text-xl font-black tracking-tight">
            {brand}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-airvault-100">
            Residential, commercial and industrial HVAC spare parts for licensed Australian tradespeople.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-airvault-100">Guildford details</h2>
          <address className="mt-3 not-italic text-sm leading-6 text-white">
            Advanced Air Parts Pty Ltd<br />
            {address}<br />
            {abn}
          </address>
          <a href={phoneHref} className="mt-3 inline-block text-sm font-semibold text-airvault-100 hover:text-white">
            {phoneLabel}
          </a>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-airvault-100">Quick links</h2>
          <nav aria-label="Footer navigation" className="mt-3 flex flex-col gap-2">
            {links.map((link) => (
              <a key={`${link.href}-${link.label}`} href={link.href} className="text-sm text-white hover:text-airvault-100">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-4 text-xs text-airvault-100 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} Advanced Air Parts Pty Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

Footer.propTypes = {
  brand: PropTypes.string,
  address: PropTypes.string,
  abn: PropTypes.string,
  phoneLabel: PropTypes.string,
  phoneHref: PropTypes.string,
  links: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
    }),
  ),
};
