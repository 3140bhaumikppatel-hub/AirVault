import PropTypes from "prop-types";

const variants = {
  primary:
    "bg-airvault-600 text-white hover:bg-airvault-700 focus-visible:ring-airvault-500",
  secondary:
    "border border-airvault-600 bg-white text-airvault-700 hover:bg-airvault-50 focus-visible:ring-airvault-500",
  danger:
    "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500",
};

export default function Button({
  children,
  label,
  type = "button",
  variant = "primary",
  disabled = false,
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex min-h-11 items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant] ?? variants.primary} ${className}`}
      {...props}
    >
      {children ?? label}
    </button>
  );
}

Button.propTypes = {
  children: PropTypes.node,
  label: PropTypes.string,
  type: PropTypes.oneOf(["button", "submit", "reset"]),
  variant: PropTypes.oneOf(["primary", "secondary", "danger"]),
  disabled: PropTypes.bool,
  className: PropTypes.string,
};
