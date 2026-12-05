import { useState } from "react";
export default function ProductImage({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className={`flex items-center justify-center bg-slate-200 text-slate-400 ${className}`}>No image</div>;
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`object-cover ${className}`} />;
}
