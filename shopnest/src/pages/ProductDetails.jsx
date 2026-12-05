import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import useProducts from "../hooks/useProducts.js";
import Status from "../components/Status.jsx";
import { useCart } from "../context/CartContext.jsx";
import ProductImage from "../components/ProductImage.jsx";
import ProductCard from "../components/ProductCard.jsx";
import Rating from "../components/Rating.jsx";
import QuantityControl from "../components/QuantityControl.jsx";

export default function ProductDetails() {
  const { id } = useParams();
  const { products, loading, error } = useProducts();
  const product = products.find((p) => p.id === id);
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  if (loading || error) return <Status loading={loading} error={error} />;
  if (!product) return <p className="p-20 text-center">Product not found. <Link className="text-brand" to="/shop">Back to shop</Link></p>;
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const add = () => { addToCart(product, qty); setAdded(true); setTimeout(() => setAdded(false), 1500); };
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <Link to="/shop" className="text-sm text-slate-500 hover:text-brand">← Back to shop</Link>
      <div className="mt-4 grid gap-10 md:grid-cols-2">
        <ProductImage src={product.image} alt={product.name} className="h-96 w-full rounded-3xl md:h-[32rem]" />
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand">{product.category}</p>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <Rating value={product.rating} />
          <p className="text-3xl font-extrabold">${product.price.toFixed(2)}</p>
          <p className="text-slate-600">{product.description}</p>
          <div className="flex items-center gap-4 pt-2">
            <QuantityControl qty={qty} onChange={setQty} />
            <button onClick={add} className="btn flex-1">{added ? "Added ✓" : "Add to cart"}</button>
          </div>
          <ul className="space-y-1 pt-4 text-sm text-slate-500"><li>✔ In stock, ships in 2 days</li><li>✔ 30-day free returns</li></ul>
        </div>
      </div>
      {related.length > 0 && (<>
        <h2 className="mb-6 mt-16 text-2xl font-bold">You may also like</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{related.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </>)}
    </div>
  );
}
