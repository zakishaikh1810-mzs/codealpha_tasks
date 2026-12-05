import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { count } = useCart();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const nav = useNavigate();
  const link = ({ isActive }) => `text-sm font-medium transition hover:text-brand ${isActive ? "text-brand" : "text-slate-600"}`;
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link to="/" className="text-xl font-extrabold tracking-tight">Shop<span className="text-brand">Nest</span></Link>
        <nav className="hidden items-center gap-8 md:flex">
          <NavLink to="/" className={link}>Home</NavLink>
          <NavLink to="/shop" className={link}>Shop</NavLink>
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/cart" className="relative rounded-lg p-2 hover:bg-slate-100" aria-label="Cart">
            <span className="text-xl">🛒</span>
            {count > 0 && <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-xs font-bold text-white">{count}</span>}
          </Link>
          <div className="hidden items-center gap-2 md:flex">
            {user ? (<>
              <span className="text-sm text-slate-600">Hi, {user.name.split(" ")[0]}</span>
              <button onClick={() => { logout(); nav("/"); }} className="btn-outline !py-1.5">Logout</button>
            </>) : (<>
              <Link to="/login" className="btn-outline !py-1.5">Login</Link>
              <Link to="/signup" className="btn !py-1.5">Sign up</Link>
            </>)}
          </div>
          <button className="p-2 md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? "✕" : "☰"}</button>
        </div>
      </div>
      {open && (
        <div className="flex flex-col gap-3 border-t border-slate-200 bg-white p-4 md:hidden" onClick={() => setOpen(false)}>
          <NavLink to="/" className={link}>Home</NavLink>
          <NavLink to="/shop" className={link}>Shop</NavLink>
          {user ? <button onClick={logout} className="text-left text-sm font-medium text-slate-600">Logout ({user.name})</button> : (<>
            <NavLink to="/login" className={link}>Login</NavLink>
            <NavLink to="/signup" className={link}>Sign up</NavLink></>)}
        </div>
      )}
    </header>
  );
}
