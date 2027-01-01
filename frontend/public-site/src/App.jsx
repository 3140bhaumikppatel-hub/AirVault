import { useState } from "react";
import { Button, Footer, Header, Input, Modal } from "@airvault/shared-ui";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const links = [{ label: "Products", href: "#products" }, { label: "Trade Pricing", href: "#pricing" }, { label: "About", href: "#about" }];

export default function App() {
  const [mode, setMode] = useState("login");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const openAuth = (nextMode) => { setMode(nextMode); setMessage(""); setError(""); setModalOpen(true); };
  const submit = async (event) => {
    event.preventDefault();
    setLoading(true); setError(""); setMessage("");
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
      setTimeout(() => { window.location.assign("http://localhost:5174"); }, 700);
    } catch (caught) {
      setError(caught.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen">
      <Header links={links} phoneLabel="02 0000 0000" phoneHref="tel:+61200000000" />
      <main>
        <section className="hero-section relative overflow-hidden bg-slate-950 px-4 py-20 text-white sm:px-6 sm:py-28 lg:px-8">
          <div className="av-grid absolute inset-0 opacity-70" />
          <div className="av-float absolute -left-20 top-20 h-72 w-72 rounded-full bg-teal-500/25 blur-3xl" />
          <div className="av-pulse-soft absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="relative mx-auto max-w-7xl">
            <p className="hero-eyebrow av-fade-up text-sm font-bold uppercase tracking-[.22em] text-teal-300">Advanced Air Parts Pty Ltd</p>
            <h1 className="hero-title av-fade-up-delay-1 mt-4 max-w-4xl text-4xl font-black leading-tight text-white sm:text-6xl lg:text-7xl">HVAC parts, <span className="av-gradient-text">trade pricing</span> and fast dispatch.</h1>
            <p className="hero-description mt-5 max-w-2xl text-lg leading-8 text-teal-100">AirVault connects licensed Australian tradespeople with residential, commercial and industrial HVAC parts.</p>
            <div className="av-fade-up-delay-2 mt-8 flex flex-wrap gap-3">
              <Button label="Create account" onClick={() => openAuth("register")} />
              <Button label="Login" variant="secondary" onClick={() => openAuth("login")} />
            </div>
          </div>
        </section>
        <section id="products" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="av-fade-up text-center"><p className="text-sm font-bold uppercase tracking-widest text-teal-700">Built for Australian trades</p><h2 className="mt-3 text-3xl font-black sm:text-5xl">Everything you need. One powerful platform.</h2></div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {["Trade self-service", "Secure authentication", "Fast dispatch"].map((title, index) => <article key={title} className={`av-card ${index === 0 ? "av-fade-up" : index === 1 ? "av-fade-up-delay-1" : "av-fade-up-delay-2"} rounded-2xl border border-teal-100 bg-white p-7 shadow-xl shadow-teal-950/5`}><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-400 text-xl font-black text-white">0{index + 1}</div><h3 className="mt-5 text-xl font-black">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{["Browse HVAC products and manage trade orders from any device.", "Register, login and protect every account with JWT-based authentication.", "Automated Australia Post and StarTrack dispatch is prepared for the next platform phase."][index]}</p></article>)}
          </div>
        </section>
      </main>
      <Footer links={links} phoneLabel="Call 02 0000 0000" phoneHref="tel:+61200000000" />
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={mode === "register" ? "Create AirVault account" : "Login to AirVault"}>
        <form onSubmit={submit} className="space-y-4">
          {mode === "register" && <Input id="name" label="Full name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />}
          <Input id="email" label="Email address" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
          <Input id="password" label="Password" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} helperText="Minimum 8 characters." required />
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
          {message && <p role="status" className="text-sm text-teal-700">{message}</p>}
          <Button type="submit" label={loading ? "Please wait..." : mode === "register" ? "Create account" : "Login"} disabled={loading} className="w-full" />
          <button type="button" onClick={() => setMode(mode === "register" ? "login" : "register")} className="w-full text-sm font-semibold text-teal-700">
            {mode === "register" ? "Already have an account? Login" : "Need an account? Register"}
          </button>
        </form>
      </Modal>
    </div>
  );
}
