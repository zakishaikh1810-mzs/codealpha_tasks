import { useState } from 'react';
import { Send } from 'lucide-react';
import { api } from '../utils/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import Avatar from './Avatar.jsx';

export default function PostForm({ onCreated }) {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return setError('Write something before posting');
    setBusy(true);
    setError('');
    try {
      onCreated(await api.post('/posts', { content }));
      setContent('');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card mb-4 p-4">
      <div className="flex gap-3">
        <Avatar user={user} />
        <div className="flex-1">
          <textarea className="input resize-none" rows={3} maxLength={500} value={content}
            onChange={(e) => setContent(e.target.value)} placeholder="What's on your mind?" />
          {error && <p className="error-box mt-2">{error}</p>}
          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs text-slate-500">{content.length}/500</span>
            <button className="btn" disabled={busy}>
              <Send className="h-4 w-4" /> {busy ? 'Posting...' : 'Post'}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
