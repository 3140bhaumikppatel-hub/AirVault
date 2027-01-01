import { useEffect, useRef } from "react";
import PropTypes from "prop-types";

export default function Modal({ isOpen, onClose, title, children, footer, closeLabel = "Close modal" }) {
  const dialogRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  useEffect(() => {
    if (!isOpen) return undefined;
    const previouslyFocused = document.activeElement;
    dialogRef.current?.focus();
    const handleKeyDown = (event) => event.key === "Escape" && onCloseRef.current();
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      previouslyFocused?.focus();
    };
  }, [isOpen]);
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-0 sm:items-center sm:p-6" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="airvault-modal-title" tabIndex={-1} className="av-modal-in max-h-[92vh] w-full overflow-y-auto rounded-t-2xl border border-white/40 bg-white/95 shadow-2xl outline-none backdrop-blur-xl sm:max-w-lg sm:rounded-2xl">
        <header className="flex items-start justify-between border-b border-slate-200 px-5 py-4 sm:px-6">
          <h2 id="airvault-modal-title" className="text-lg font-bold text-slate-900">{title}</h2>
          <button type="button" aria-label={closeLabel} onClick={onClose} className="ml-4 inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600">×</button>
        </header>
        <div className="px-5 py-5 sm:px-6">{children}</div>
        {footer && <footer className="flex flex-col-reverse gap-2 border-t border-slate-200 px-5 py-4 sm:flex-row sm:justify-end sm:px-6">{footer}</footer>}
      </section>
    </div>
  );
}

Modal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  title: PropTypes.node.isRequired,
  children: PropTypes.node,
  footer: PropTypes.node,
  closeLabel: PropTypes.string,
};
