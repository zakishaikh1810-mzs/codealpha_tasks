export default function QuantityControl({ qty, onChange }) {
  return (
    <div className="inline-flex items-center rounded-lg border border-slate-300 bg-white">
      <button className="px-3 py-2 hover:bg-slate-100" onClick={() => onChange(Math.max(1, qty - 1))} aria-label="Decrease">−</button>
      <span className="w-10 text-center text-sm font-semibold">{qty}</span>
      <button className="px-3 py-2 hover:bg-slate-100" onClick={() => onChange(qty + 1)} aria-label="Increase">+</button>
    </div>
  );
}
