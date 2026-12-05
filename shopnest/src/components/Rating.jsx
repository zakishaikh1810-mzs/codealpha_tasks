export default function Rating({ value }) {
  return <span className="text-sm text-amber-500">{"★".repeat(Math.round(value))}{"☆".repeat(5 - Math.round(value))} <span className="text-slate-500">{value}</span></span>;
}
