import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import ProductImage from "../components/ProductImage.jsx";
import QuantityControl from "../components/QuantityControl.jsx";
import OrderSummary from "../components/OrderSummary.jsx";

export default function Cart() {
  const { items, updateQty, removeFromCart } = useCart();
  if (!items.length) return (
    <div className="py-24 text-center"><div className="text-6xl">🛒</div><h1 className="mt-4 text-2xl font-bold">Your cart is empty</h1>
      <Link to="/shop" className="btn mt-6">Continue shopping</Link></div>
  );
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-bold">Shopping cart</h1>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {items.map((i) => (
            <div key={i.id} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4">
              <ProductImage src={i.image} alt={i.name} className="h-24 w-24 rounded-xl" />
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex justify-between gap-2">
                  <Link to={`/product/${i.id}`} className="font-semibold hover:text-brand">{i.name}</Link>
                  <span className="font-bold">${(i.price * i.qty).toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <QuantityControl qty={i.qty} onChange={(q) => updateQty(i.id, q)} />
                  <button onClick={() => removeFromCart(i.id)} className="text-sm font-medium text-red-500 hover:underline">Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div><OrderSummary /><Link to="/checkout" className="btn mt-4 w-full">Proceed to checkout</Link></div>
      </div>
    </div>
  );
}
