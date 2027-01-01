import { useEffect, useState } from "react";
import { Button, Header, Input } from "@airvault/shared-ui";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function App() {
  const [user] = useState(() => {
    return null;
  });
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [admin, setAdmin] = useState(null);
  useEffect(() => {
    fetch(`${API_URL}/api/auth/me`, { credentials: "include" })
      .then((response) => response.ok ? response.json() : null)
      .then((data) => data?.user?.role === "admin" ? setAdmin(data.user) : null)
      .catch(() => null);
  }, []);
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
      if (data.user.role !== "admin") throw new Error("This account does not have admin access.");
      localStorage.setItem("airvault_token", data.token);
      localStorage.setItem("airvault_user", JSON.stringify(data.user));
      setAdmin(data.user);
    } catch (caught) {
      setError(caught.message);
    }
  };
  return (
    <div className="min-h-screen">
      <Header links={[{ label: "Dashboard", href: "/" }, { label: "Users", href: "#users" }]} phoneLabel="Admin support" phoneHref="tel:+61200000000" />
      <main className="relative overflow-hidden px-4 py-12 sm:px-6 lg:px-8">
        <div className="av-grid absolute inset-0 opacity-40" />
        <div className="av-float absolute -right-20 top-10 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
        <h1 className="av-fade-up text-4xl font-black sm:text-5xl">AirVault <span className="av-gradient-text">Admin Console</span></h1>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="av-card av-fade-up rounded-2xl border border-teal-100 bg-white/85 p-5 shadow-xl backdrop-blur"><p className="text-sm text-slate-500">Users</p><p className="mt-2 text-3xl font-black">—</p></div>
          <div className="av-card av-fade-up-delay-1 rounded-2xl border border-teal-100 bg-white/85 p-5 shadow-xl backdrop-blur"><p className="text-sm text-slate-500">Orders</p><p className="mt-2 text-3xl font-black">—</p></div>
          <div className="av-card av-fade-up-delay-2 rounded-2xl border border-teal-100 bg-white/85 p-5 shadow-xl backdrop-blur"><p className="text-sm text-slate-500">Products</p><p className="mt-2 text-3xl font-black">—</p></div>
        </div>
        <section id="users" className="mt-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold">Authentication status</h2>
          {admin ? <p className="mt-3 text-slate-600">Signed-in admin: {admin.email}</p> : <form onSubmit={login} className="mt-4 max-w-md space-y-4"><Input id="admin-email" label="Admin email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required /><Input id="admin-password" label="Password" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required />{error && <p role="alert" className="text-sm text-red-600">{error}</p>}<Button type="submit" label="Admin login" className="w-full" /></form>}
          <Button label="Open public website" className="mt-5" onClick={() => window.open("http://localhost:5173", "_blank")} />
        </section>
        </div>
      </main>
    </div>
  );
}
