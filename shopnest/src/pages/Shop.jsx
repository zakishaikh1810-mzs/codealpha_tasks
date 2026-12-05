import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import useProducts from "../hooks/useProducts.js";
import Status from "../components/Status.jsx";
import ProductCard from "../components/ProductCard.jsx";

export default function Shop() {
  const { products, categories, loading, error } = useProducts();
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const category = params.get("category") || "All";

  const list = useMemo(() => {
    let r = products.filter((p) =>
      (category === "All" || p.category === category) && p.name.toLowerCase().includes(search.toLowerCase()));
    if (sort === "low") r = [...r].sort((a, b) => a.price - b.price);
    if (sort === "high") r = [...r].sort((a, b) => b.price - a.price);
    if (sort === "rating") r = [...r].sort((a, b) => b.rating - a.rating);
    if (sort === "name") r = [...r].sort((a, b) => a.name.localeCompare(b.name));
    return r;
  }, [products, category, search, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-bold">Shop</h1>
      <div className="mb-6 flex flex-col gap-3 md:flex-row">
        <input className="input md:flex-1" placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="input md:w-56" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="featured">Sort: Featured</option><option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option><option value="rating">Top Rated</option><option value="name">Name A–Z</option>
        </select>
      </div>
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button key={c} onClick={() => setParams(c === "All" ? {} : { category: c })}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${category === c ? "border-brand bg-brand text-white" : "border-slate-300 bg-white hover:border-brand"}`}>{c}</button>
        ))}
      </div>
      <Status loading={loading} error={error} />
      {!loading && !error && list.length === 0 ? <p className="py-20 text-center text-slate-500">No products found.</p> : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      )}
    </div>
  );
}
