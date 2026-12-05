import { useCart } from "../context/CartContext.jsx";
const Row = ({ l, v, b }) => <div className={`flex justify-between ${b ? "border-t pt-3 text-lg font-bold" : "text-sm text-slate-600"}`}><span>{l}</span><span>{v}</span></div>;
export default function OrderSummary() {
  const { subtotal } = useCart();
  const shipping = subtotal > 100 || subtotal === 0 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  return (
    <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-bold">Order summary</h2>
      <Row l="Subtotal" v={`$${subtotal.toFixed(2)}`} />
      <Row l="Shipping" v={shipping ? `$${shipping.toFixed(2)}` : "Free"} />
      <Row l="Tax (8%)" v={`$${tax.toFixed(2)}`} />
      <Row b l="Total" v={`$${(subtotal + shipping + tax).toFixed(2)}`} />
    </div>
  );
}
