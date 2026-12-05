import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import ProductImage from "./ProductImage.jsx";
import Rating from "./Rating.jsx";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:shadow-xl">
      <Link to={`/product/${product.id}`} className="block overflow-hidden">
        <ProductImage src={product.image} alt={product.name} className="h-56 w-full transition duration-500 group-hover:scale-105" />
      </Link>
      <div className="space-y-2 p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-brand">{product.category}</p>
        <Link to={`/product/${product.id}`} className="block font-semibold hover:text-brand">{product.name}</Link>
        <Rating value={product.rating} />
        <div className="flex items-center justify-between pt-1">
          <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
          <button onClick={() => addToCart(product)} className="btn !px-3 !py-1.5">Add</button>
        </div>
      </div>
    </div>
  );
}
