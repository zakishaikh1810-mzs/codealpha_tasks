import { useState } from 'react';

// Shows the profile picture, or the first letter of the username as a fallback
export default function Avatar({ user, size = 40 }) {
  const [broken, setBroken] = useState(false);
  const style = { width: size, height: size, fontSize: size * 0.4 };

  if (user?.avatar && !broken) {
    return (
      <img src={user.avatar} alt={user.username} style={style} onError={() => setBroken(true)}
        className="shrink-0 rounded-full bg-slate-200 object-cover" />
    );
  }
  return (
    <div style={style} className="flex shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
      {user?.username?.[0]?.toUpperCase() || '?'}
    </div>
  );
}
