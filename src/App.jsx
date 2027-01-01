import { useState } from "react";
import { Button, Footer, Header, Input, Modal } from "./components/common";

const links = [
  { label: "Products", href: "#products" },
  { label: "Trade Pricing", href: "#trade-pricing" },
  { label: "About", href: "#about" },
];

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Header
        links={links}
        phoneLabel="02 0000 0000"
        phoneHref="tel:+61200000000"
        onNavigate={(href) => window.history.pushState({}, "", href)}
      />

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="rounded-2xl bg-airvault-900 px-6 py-12 text-white sm:px-10">
          <p className="text-sm font-bold uppercase tracking-widest text-airvault-100">Common layout components</p>
          <h1 className="mt-3 max-w-2xl text-3xl font-black sm:text-5xl">AirVault shared UI components</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-airvault-100">
            Responsive Tailwind components for the AirVault MERN frontend.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button label="Primary button" onClick={() => setModalOpen(true)} />
            <Button label="Secondary button" variant="secondary" />
          </div>
        </section>

        <section id="products" className="grid gap-6 py-12 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold">Text inputs</h2>
            <div className="mt-5 space-y-4">
              <Input id="email" label="Email address" type="email" placeholder="tradesperson@example.com" />
              <Input id="account" label="Account number" helperText="Use your AirVault trade account number." />
              <Input id="postcode" label="Postcode" error="Enter a valid Australian postcode." />
            </div>
          </div>
          <div id="trade-pricing" className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold">Modal</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">The modal supports keyboard close, backdrop close and responsive mobile layout.</p>
            <Button label="Open modal" className="mt-5" onClick={() => setModalOpen(true)} />
          </div>
        </section>
      </main>

      <Footer
        links={links}
        phoneLabel="Call 02 0000 0000"
        phoneHref="tel:+61200000000"
        abn="ABN: To be confirmed"
      />

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="AirVault component modal"
        footer={
          <>
            <Button label="Cancel" variant="secondary" onClick={() => setModalOpen(false)} />
            <Button label="Confirm" onClick={() => setModalOpen(false)} />
          </>
        }
      >
        <p className="text-sm leading-6 text-slate-600">
          This shared modal renders responsively across mobile and desktop.
        </p>
      </Modal>
    </div>
  );
}
