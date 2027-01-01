import { useState } from "react";
import { Button, Footer, Header, Input, Modal } from "@airvault/shared-ui";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const links = [
  { label: "What is AirVault?", href: "#about" },
  { label: "What it contains", href: "#platform" },
  { label: "Why use it?", href: "#why" },
];

const features = [
  { number: "01", title: "Trade self-service", text: "Browse HVAC parts, check trade availability and place orders without waiting at the counter." },
  { number: "02", title: "Trade pricing", text: "A dedicated account experience for licensed Australian tradespeople and approved trade pricing." },
  { number: "03", title: "Fast dispatch", text: "Australia Post and StarTrack dispatch workflows are designed to reduce manual handling." },
  { number: "04", title: "Secure accounts", text: "JWT authentication, password hashing and protected account sessions keep access controlled." },
  { number: "05", title: "Omnichannel ordering", text: "The platform is designed for web and mobile ordering across one connected business ecosystem." },
  { number: "06", title: "Trade-first support", text: "Guildford-based support for residential, commercial and industrial HVAC spare parts." },
];

const steps = [
  { title: "Create your account", text: "Sign up with your name, email and secure password." },
  { title: "Login securely", text: "Access your account with JWT-based authentication." },
  { title: "Use your dashboard", text: "Continue to your user panel and manage future orders from one place." },
];

export default function App() {
  const [mode, setMode] = useState("login");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const openAuth = (nextMode) => {
    setMode(nextMode);
    setMessage("");
    setError("");
    setModalOpen(true);
  };

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    try {
      const response = await fetch(`${API_URL}/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(mode === "register" ? form : { email: form.email, password: form.password }),
        credentials: "include",
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Authentication failed.");
      localStorage.setItem("airvault_token", data.token);
      localStorage.setItem("airvault_user", JSON.stringify(data.user));
      setMessage(`${mode === "register" ? "Account created" : "Login successful"} for ${data.user.email}.`);
      setForm({ name: "", email: "", password: "" });
      setTimeout(() => window.location.assign("http://localhost:5174"), 700);
    } catch (caught) {
      setError(caught.message === "Failed to fetch" ? "Cannot reach the API. Start the backend at http://localhost:5000." : caught.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-slate-100">
      <Header links={links} phoneLabel="Call Advanced Air Parts" phoneHref="tel:+61200000000" stickyCallLabel="Call us" />

      <main>
        <section className="hero-section relative overflow-hidden bg-slate-950 px-4 py-24 text-white sm:px-6 sm:py-32 lg:px-8">
          <div className="av-grid absolute inset-0 opacity-60" />
          <div className="av-float absolute -left-24 top-16 h-80 w-80 rounded-full bg-teal-500/20 blur-3xl" />
          <div className="av-pulse-soft absolute -right-24 bottom-0 h-[28rem] w-[28rem] rounded-full bg-cyan-400/15 blur-3xl" />
          <div className="absolute left-[58%] top-24 h-40 w-40 rounded-full border border-teal-300/20" />
          <div className="absolute left-[62%] top-32 h-24 w-24 rounded-full border border-cyan-300/20" />
          <div className="relative mx-auto max-w-7xl">
            <div className="av-fade-up inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-teal-200">
              <span className="h-2 w-2 rounded-full bg-teal-300 shadow-[0_0_18px_#5eead4]" />
              Australian HVAC trade platform
            </div>
            <h1 className="hero-title av-fade-up-delay-1 mt-7 max-w-5xl text-5xl font-black leading-[.94] tracking-tight text-white sm:text-7xl lg:text-[5.75rem]">
              HVAC ordering,<br />
              <span className="av-gradient-text">built for trades.</span>
            </h1>
            <p className="hero-description av-fade-up-delay-2 mt-7 max-w-2xl text-lg leading-8 text-teal-100 sm:text-xl">
              AirVault is Advanced Air Parts&apos; digital trade platform for ordering residential, commercial and industrial HVAC spare parts, filtration media, compressors, motors, capacitors and refrigeration brassware.
            </p>
            <div className="av-fade-up-delay-2 mt-9 flex flex-wrap gap-3">
              <Button label="Sign Up" className="min-h-13 px-7 text-base shadow-[0_14px_40px_-12px_rgba(45,212,191,.8)]" onClick={() => openAuth("register")} />
              <Button label="Login" variant="secondary" className="min-h-13 border-white/30 bg-white/10 px-7 text-base text-white hover:bg-white/20" onClick={() => openAuth("login")} />
            </div>
            <div className="av-fade-up-delay-2 mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-300">
              <span>✓ Licensed trade accounts</span>
              <span>✓ Secure JWT login</span>
              <span>✓ Australia Post / StarTrack ready</span>
            </div>
          </div>
        </section>

        <section id="about" className="relative px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center">
            <div className="av-fade-up">
              <p className="text-sm font-bold uppercase tracking-[.18em] text-teal-700 dark:text-teal-300">What is AirVault?</p>
              <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">A modern trade ordering ecosystem for Advanced Air Parts.</h2>
            </div>
            <div className="av-fade-up-delay-1 rounded-3xl border border-teal-100 bg-white p-7 shadow-2xl shadow-teal-950/10 dark:border-slate-700 dark:bg-slate-900 sm:p-9">
              <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">
                Advanced Air Parts Pty Ltd, Guildford NSW 2161, currently receives many orders through counter visits, phone calls and paper invoices. AirVault modernizes that process with a connected web and mobile ordering experience.
              </p>
              <p className="mt-5 leading-7 text-slate-600 dark:text-slate-300">
                It gives licensed Australian tradespeople a faster way to access products, trade pricing and account self-service while preparing the business for automated dispatch.
              </p>
            </div>
          </div>
        </section>

        <section id="platform" className="relative overflow-hidden bg-slate-950 px-4 py-20 text-white sm:px-6 lg:px-8">
          <div className="av-grid absolute inset-0 opacity-30" />
          <div className="relative mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[.18em] text-teal-300">What the website contains</p>
              <h2 className="mt-4 text-4xl font-black sm:text-5xl">One platform. Six trade-focused capabilities.</h2>
              <p className="mt-5 text-lg leading-8 text-slate-300">The AirVault experience is built around the daily needs of HVAC tradespeople and the operational needs of Advanced Air Parts.</p>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <article key={feature.title} className={`av-card ${index < 3 ? "av-fade-up" : "av-fade-up-delay-1"} rounded-2xl border border-white/10 bg-white/[.055] p-7 backdrop-blur-xl`}>
                  <span className="text-xs font-black tracking-[.22em] text-teal-300">{feature.number}</span>
                  <h3 className="mt-5 text-xl font-black">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{feature.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="why" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-[.18em] text-teal-700 dark:text-teal-300">Why use AirVault?</p>
              <h2 className="mt-4 text-4xl font-black sm:text-5xl">Less manual work. More time on the job.</h2>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {steps.map((step, index) => (
                <article key={step.title} className="av-card relative overflow-hidden rounded-3xl border border-teal-100 bg-white p-8 shadow-xl shadow-teal-950/5 dark:border-slate-700 dark:bg-slate-900">
                  <div className="absolute -right-6 -top-8 text-[8rem] font-black text-teal-500/[.07]">0{index + 1}</div>
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-400 text-lg font-black text-white">{index + 1}</div>
                  <h3 className="relative mt-6 text-xl font-black">{step.title}</h3>
                  <p className="relative mt-3 leading-7 text-slate-600 dark:text-slate-300">{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 pb-20 sm:px-6 lg:px-8">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-teal-700 via-teal-600 to-cyan-500 px-6 py-14 text-white shadow-2xl shadow-teal-900/30 sm:px-12">
            <div className="av-pulse-soft absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
            <div className="relative max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[.18em] text-teal-100">Ready to use AirVault?</p>
              <h2 className="mt-4 text-4xl font-black sm:text-5xl">Create your trade account or login now.</h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-teal-50">Your account opens the path to the AirVault user panel and future self-service ordering features.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button label="Sign Up" className="bg-white px-7 text-teal-800 hover:bg-teal-50" onClick={() => openAuth("register")} />
                <Button label="Login" variant="secondary" className="border-white/40 bg-transparent px-7 text-white hover:bg-white/10" onClick={() => openAuth("login")} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer links={links} phoneLabel="Call Advanced Air Parts" phoneHref="tel:+61200000000" />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={mode === "register" ? "Create AirVault account" : "Login to AirVault"}>
        <form onSubmit={submit} className="space-y-4">
          {mode === "register" && <Input id="name" label="Full name" value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} required />}
          <Input id="email" label="Email address" type="email" value={form.email} onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} required />
          <Input id="password" label="Password" type="password" value={form.password} onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))} helperText="Minimum 8 characters." required />
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
          {message && <p role="status" className="text-sm text-teal-700">{message}</p>}
          <Button type="submit" label={loading ? "Please wait..." : mode === "register" ? "Sign Up" : "Login"} disabled={loading} className="w-full" />
          <button type="button" onClick={() => { setMode((current) => current === "register" ? "login" : "register"); setError(""); setMessage(""); }} className="w-full text-sm font-semibold text-teal-700">
            {mode === "register" ? "Already have an account? Login" : "Need an account? Sign Up"}
          </button>
        </form>
      </Modal>
    </div>
  );
}
