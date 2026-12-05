import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function AuthForm({ mode }) {
  const isSignup = mode === "signup";
  const { login, signup } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (isSignup) {
        if (form.password.length < 6) throw new Error("Password must be at least 6 characters");
        if (form.password !== form.confirm) throw new Error("Passwords do not match");
        await signup(form);
      } else await login(form);
      nav("/");
    } catch (err) { setError(err.message); }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <form onSubmit={submit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold">{isSignup ? "Create account" : "Welcome back"}</h1>
        {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</p>}
        {isSignup && <input required className="input" placeholder="Full name" value={form.name} onChange={set("name")} />}
        <input required type="email" className="input" placeholder="Email" value={form.email} onChange={set("email")} />
        <input required type="password" className="input" placeholder="Password" value={form.password} onChange={set("password")} />
        {isSignup && <input required type="password" className="input" placeholder="Confirm password" value={form.confirm} onChange={set("confirm")} />}
        <button className="btn w-full">{isSignup ? "Sign up" : "Login"}</button>
        <p className="text-center text-sm text-slate-500">
          {isSignup ? "Already have an account?" : "New here?"}{" "}
          <Link className="font-semibold text-brand" to={isSignup ? "/login" : "/signup"}>{isSignup ? "Login" : "Create account"}</Link>
        </p>
      </form>
    </div>
  );
}
