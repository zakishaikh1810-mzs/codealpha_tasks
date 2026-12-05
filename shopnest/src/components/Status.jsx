export default function Status({ loading, error }) {
  if (loading) return <p className="py-20 text-center text-slate-500">Loading...</p>;
  if (error) return <p className="py-20 text-center text-red-500">{error}</p>;
  return null;
}
