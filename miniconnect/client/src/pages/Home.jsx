import { useEffect, useState } from 'react';
import { api } from '../utils/api.js';
import PostForm from '../components/PostForm.jsx';
import PostCard from '../components/PostCard.jsx';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/posts').then(setPosts).catch((err) => setError(err.message)).finally(() => setLoading(false));
  }, []);

  return (
    <>
      <PostForm onCreated={(post) => setPosts([post, ...posts])} />
      {error && <p className="error-box mb-4">{error}</p>}
      {loading ? (
        <p className="text-center text-slate-500">Loading posts...</p>
      ) : posts.length === 0 ? (
        <p className="card p-6 text-center text-slate-500">No posts yet. Write the first one above.</p>
      ) : (
        <div className="space-y-4">
          {posts.map((p) => (
            <PostCard key={p._id} post={p} onDelete={(id) => setPosts(posts.filter((x) => x._id !== id))} />
          ))}
        </div>
      )}
    </>
  );
}
