import { Link } from "react-router-dom";
import useProducts from "../hooks/useProducts.js";
import Status from "../components/Status.jsx";
import ProductCard from "../components/ProductCard.jsx";

export default function Home() {
  const { products, categories, loading, error } = useProducts();
  const featured = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);
  return (
    <>
      <section className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-20 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-200">New season</p>
            <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">Upgrade your everyday style.</h1>
            <p className="mt-4 max-w-md text-indigo-100">Discover premium electronics, fashion and home essentials at honest prices.</p>
            <div className="mt-8 flex gap-3">
              <Link to="/shop" className="rounded-lg bg-white px-6 py-3 font-semibold text-brand hover:bg-indigo-50">Shop now</Link>
              <Link to="/signup" className="rounded-lg border border-white/40 px-6 py-3 font-semibold hover:bg-white/10">Join free</Link>
            </div>
          </div>
          <img src={products[0]?.image} alt="Featured" className="hidden h-96 w-full rounded-3xl object-cover shadow-2xl md:block" />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pt-14">
        <h2 className="mb-6 text-2xl font-bold">Shop by category</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.slice(1).map((c) => (
            <Link key={c} to={`/shop?category=${c}`} className="rounded-2xl border border-slate-200 bg-white p-6 text-center font-semibold transition hover:border-brand hover:text-brand hover:shadow-md">{c}</Link>
          ))}
        </div>
      </section>
      <Status loading={loading} error={error} />
      <section className="mx-auto max-w-7xl px-4 pt-14">
        <div className="mb-6 flex items-end justify-between"><h2 className="text-2xl font-bold">Top rated</h2><Link to="/shop" className="text-sm font-semibold text-brand">View all →</Link></div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{featured.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>
      <section className="mx-auto mt-14 grid max-w-7xl gap-4 px-4 text-center sm:grid-cols-3">
        {[["🚚","Free shipping","On orders over $100"],["↩️","Easy returns","30-day return policy"],["🔒","Secure checkout","Your data is protected"]].map(([i, t, d]) => (
          <div key={t} className="rounded-2xl bg-white p-6 shadow-sm"><div className="text-3xl">{i}</div><h3 className="mt-2 font-semibold">{t}</h3><p className="text-sm text-slate-500">{d}</p></div>
        ))}
      </section>
    </>
  );
}
