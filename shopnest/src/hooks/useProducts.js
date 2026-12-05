import { useEffect, useState } from "react";
import { api } from "../api.js";

// Loads products from the backend. Mongo's _id is copied to id so the UI can use product.id.
export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    api("/products")
      .then((list) => setProducts(list.map((p) => ({ ...p, id: p._id }))))
      .catch(() => setError("Could not load products. Is the server running?"))
      .finally(() => setLoading(false));
  }, []);
  const categories = ["All", ...new Set(products.map((p) => p.category))];
  return { products, categories, loading, error };
}
