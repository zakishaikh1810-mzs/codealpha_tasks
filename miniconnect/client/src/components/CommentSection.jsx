import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api, formatDate } from '../utils/api.js';
import Avatar from './Avatar.jsx';

export default function CommentSection({ postId, comments, onAdded }) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return setError('Comment cannot be empty');
    try {
      onAdded(await api.post(`/posts/${postId}/comments`, { text }));
      setText('');
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="mt-3 border-t border-slate-100 pt-3">
      {comments.length === 0 && <p className="mb-2 text-sm text-slate-500">No comments yet.</p>}
      <ul className="mb-3 space-y-3">
        {comments.map((c) => (
          <li key={c._id} className="flex gap-2">
            <Avatar user={c.author} size={28} />
            <div className="min-w-0 flex-1 rounded-lg bg-slate-50 px-3 py-2">
              <div className="flex flex-wrap items-baseline gap-x-2">
                <Link to={`/profile/${c.author._id}`} className="text-sm font-medium hover:underline">{c.author.username}</Link>
                <span className="text-xs text-slate-500">{formatDate(c.createdAt)}</span>
              </div>
              <p className="break-words text-sm text-slate-800">{c.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input className="input" maxLength={300} value={text} onChange={(e) => setText(e.target.value)}
          placeholder="Write a comment..." aria-label="Write a comment" />
        <button className="btn">Comment</button>
      </form>
      {error && <p className="error-box mt-2">{error}</p>}
    </div>
  );
}
