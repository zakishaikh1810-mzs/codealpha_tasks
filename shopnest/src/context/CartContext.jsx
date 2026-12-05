import { createContext, useContext, useEffect, useReducer } from "react";
const CartContext = createContext();

function reducer(state, a) {
  switch (a.type) {
    case "ADD": {
      const found = state.find((i) => i.id === a.product.id);
      if (found) return state.map((i) => i.id === a.product.id ? { ...i, qty: i.qty + a.qty } : i);
      return [...state, { ...a.product, qty: a.qty }];
    }
    case "REMOVE": return state.filter((i) => i.id !== a.id);
    case "QTY": return state.map((i) => i.id === a.id ? { ...i, qty: Math.max(1, a.qty) } : i);
    case "CLEAR": return [];
    default: return state;
  }
}
const load = () => { try { return JSON.parse(localStorage.getItem("cart_v2")) || []; } catch { return []; } };

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, [], load);
  useEffect(() => localStorage.setItem("cart_v2", JSON.stringify(items)), [items]);
  const value = {
    items,
    addToCart: (product, qty = 1) => dispatch({ type: "ADD", product, qty }),
    removeFromCart: (id) => dispatch({ type: "REMOVE", id }),
    updateQty: (id, qty) => dispatch({ type: "QTY", id, qty }),
    clearCart: () => dispatch({ type: "CLEAR" }),
    count: items.reduce((n, i) => n + i.qty, 0),
    subtotal: items.reduce((n, i) => n + i.qty * i.price, 0),
  };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export const useCart = () => useContext(CartContext);
