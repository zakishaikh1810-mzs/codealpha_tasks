import { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import OrderSummary from "../components/OrderSummary.jsx";

function Field({ label, value, onChange, ...rest }) {
  return <label className="block text-sm font-medium">{label}<input required className="input mt-1" value={value} onChange={onChange} {...rest} /></label>;
}

export default function Checkout() {
  const { items, clearCart } = useCart();
  const { user } = useAuth();
  const [orderId, setOrderId] = useState(null);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "", address: "", city: "", zip: "", card: "" });
  const f = (k, label, extra = {}) => <Field label={label} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} {...extra} />;

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { card, ...shipping } = form;
      const order = await api("/orders", { method: "POST", body: { items, shipping } });
      setOrderId(order._id.slice(-6).toUpperCase());
      clearCart();
    } catch (err) { setError(err.message); }
  };

  if (!user) return <div className="py-24 text-center"><p>Please log in to place your order.</p><Link to="/login" className="btn mt-4">Login</Link></div>;
  if (orderId) return (
    <div className="py-24 text-center"><div className="text-6xl">🎉</div><h1 className="mt-4 text-2xl font-bold">Order placed!</h1>
      <p className="mt-2 text-slate-500">Your order number is <b>{orderId}</b>.</p>
      <Link to="/shop" className="btn mt-6">Keep shopping</Link></div>
  );
  if (!items.length) return <div className="py-24 text-center"><p>Your cart is empty.</p><Link to="/shop" className="btn mt-4">Go to shop</Link></div>;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-bold">Checkout</h1>
      <form onSubmit={submit} className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-2">
          {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</p>}
          <h2 className="text-lg font-bold">Shipping details</h2>
          <div className="grid gap-4 sm:grid-cols-2">{f("name", "Full name")}{f("email", "Email", { type: "email" })}</div>
          {f("address", "Address")}
          <div className="grid gap-4 sm:grid-cols-2">{f("city", "City")}{f("zip", "ZIP code")}</div>
          <h2 className="pt-2 text-lg font-bold">Payment (demo only)</h2>
          {f("card", "Card number", { placeholder: "4242 4242 4242 4242", inputMode: "numeric", minLength: 12 })}
        </div>
        <div><OrderSummary /><button className="btn mt-4 w-full">Place order</button></div>
      </form>
    </div>
  );
}
