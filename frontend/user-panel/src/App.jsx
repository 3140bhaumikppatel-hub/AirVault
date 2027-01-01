import { useEffect, useState } from "react";
import { Button, Header, Input } from "@airvault/shared-ui";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function App() {
  const [user, setUser] = useState(() => {
    return null;
  });
  const [form, setForm] = useState({ email: "", password: "" });
  useEffect(() => {
    fetch(`${API_URL}/api/auth/me`, { credentials: "include" })
      .then((response) => response.ok ? response.json() : null)
      .then((data) => data && setUser(data.user))
      .catch(() => null);
  }, []);
  const [error, setError] = useState("");
  const login = async (event) => {
    event.preventDefault();
    setError("");
    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
        credentials: "include",
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Login failed.");
      localStorage.setItem("airvault_token", data.token);
      localStorage.setItem("airvault_user", JSON.stringify(data.user));
      setUser(data.user);
    } catch (caught) {
      setError(caught.message);
    }
  };
  const logout = () => {
    localStorage.removeItem("airvault_token");
    localStorage.removeItem("airvault_user");
    setUser(null);
  };
  return (
    <div className="min-h-screen">
      <Header links={[{ label: "Dashboard", href: "/" }, { label: "Orders", href: "#orders" }]} phoneLabel="Call support" phoneHref="tel:+61200000000" />
      <main className="relative overflow-hidden px-4 py-12 sm:px-6 lg:px-8">
        <div className="av-grid absolute inset-0 opacity-50" />
        <div className="av-pulse-soft absolute right-0 top-20 h-72 w-72 rounded-full bg-teal-300/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
        <h1 className="av-fade-up text-4xl font-black sm:text-5xl">Welcome to your <span className="av-gradient-text">AirVault</span> account.</h1>
        {user ? <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"><p className="text-lg font-bold">Welcome, {user.name}</p><p className="mt-2 text-slate-600">{user.email} · {user.role}</p><Button label="Logout" variant="secondary" className="mt-5" onClick={logout} /></div> : <form onSubmit={login} className="mt-6 max-w-md rounded-xl border border-slate-200 bg-white p-6"><h2 className="text-xl font-bold">User login</h2><div className="mt-4 space-y-4"><Input id="user-email" label="Email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required /><Input id="user-password" label="Password" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required /></div>{error && <p role="alert" className="mt-3 text-sm text-red-600">{error}</p>}<Button type="submit" label="Login" className="mt-5 w-full" /><a href="http://localhost:5173" className="mt-4 block text-center text-sm font-semibold text-teal-700">Create account on public website →</a></form>}
        <section id="orders" className="av-card av-fade-up-delay-2 mt-8 rounded-2xl border border-teal-100 bg-white/85 p-6 shadow-xl shadow-teal-950/5 backdrop-blur"><h2 className="text-xl font-bold">Orders</h2><p className="mt-2 text-slate-600">Order history will be added in a later week.</p></section>
        </div>
      </main>
    </div>
  );
}
