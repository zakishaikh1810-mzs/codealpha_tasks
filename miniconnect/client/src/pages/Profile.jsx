import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Pencil } from 'lucide-react';
import { api } from '../utils/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import Avatar from '../components/Avatar.jsx';
import PostCard from '../components/PostCard.jsx';

export default function Profile() {
  const { id } = useParams();
  const { user: me, setUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ avatar: '', bio: '' });

  useEffect(() => {
    setProfile(null);
    setError('');
    setEditing(false);
    api.get(`/users/${id}`)
      .then((data) => { setProfile(data.user); setPosts(data.posts); })
      .catch((err) => setError(err.message));
  }, [id]);

  const isMe = me._id === id;

  const startEdit = () => {
    setForm({ avatar: profile.avatar || '', bio: profile.bio || '' });
    setError('');
    setEditing(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const data = await api.put('/users/me', form);
      setUser(data.user);
      setProfile({ ...profile, avatar: data.user.avatar, bio: data.user.bio });
      setEditing(false);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  if (error && !profile) return <p className="error-box">{error}</p>;
  if (!profile) return <p className="text-center text-slate-500">Loading profile...</p>;

  return (
    <>
      <section className="card mb-4 p-5">
        <div className="flex items-start gap-4">
          <Avatar user={profile} size={72} />
          <div className="min-w-0 flex-1">
            <h1 className="text-xl font-semibold">{profile.username}</h1>
            <p className="mt-1 break-words text-slate-600">{profile.bio || 'No bio yet.'}</p>
            <p className="mt-2 text-sm text-slate-500">{posts.length} {posts.length === 1 ? 'post' : 'posts'}</p>
          </div>
          {isMe && !editing && (
            <button onClick={startEdit} className="flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-50">
              <Pencil className="h-4 w-4" /> Edit
            </button>
          )}
        </div>

        {editing && (
          <form onSubmit={handleSave} className="mt-4 space-y-3 border-t border-slate-100 pt-4">
            {error && <p className="error-box">{error}</p>}
            <label className="block text-sm font-medium">Profile picture URL
              <input className="input mt-1" placeholder="https://..." value={form.avatar}
                onChange={(e) => setForm({ ...form, avatar: e.target.value })} />
            </label>
            <label className="block text-sm font-medium">Bio
              <textarea className="input mt-1 resize-none" rows={2} maxLength={160} value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })} />
            </label>
            <div className="flex gap-2">
              <button className="btn">Save changes</button>
              <button type="button" onClick={() => setEditing(false)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50">Cancel</button>
            </div>
          </form>
        )}
      </section>

      {posts.length === 0 ? (
        <p className="card p-6 text-center text-slate-500">No posts yet.</p>
      ) : (
        <div className="space-y-4">
          {posts.map((p) => (
            <PostCard key={p._id} post={p} onDelete={(pid) => setPosts(posts.filter((x) => x._id !== pid))} />
          ))}
        </div>
      )}
    </>
  );
}
