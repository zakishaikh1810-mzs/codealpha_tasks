import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, Trash2 } from 'lucide-react';
import { api, formatDate } from '../utils/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import Avatar from './Avatar.jsx';
import CommentSection from './CommentSection.jsx';

export default function PostCard({ post, onDelete }) {
  const { user } = useAuth();
  const [likes, setLikes] = useState(post.likes);
  const [comments, setComments] = useState(post.comments || []);
  const [error, setError] = useState('');

  const liked = likes.includes(user._id);
  const isOwner = post.author._id === user._id;

  const toggleLike = async () => {
    try {
      const data = await api.put(`/posts/${post._id}/like`);
      setLikes(data.likes);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await api.delete(`/posts/${post._id}`);
      onDelete(post._id);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <article className="card p-4">
      <header className="flex items-start gap-3">
        <Avatar user={post.author} />
        <div className="min-w-0 flex-1">
          <Link to={`/profile/${post.author._id}`} className="font-medium hover:underline">{post.author.username}</Link>
          <p className="text-xs text-slate-500">{formatDate(post.createdAt)}</p>
        </div>
        {isOwner && (
          <button onClick={handleDelete} aria-label="Delete post"
            className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600">
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </header>

      <p className="mt-3 whitespace-pre-wrap break-words text-slate-800">{post.content}</p>

      <div className="mt-3 flex items-center gap-4 text-sm">
        <button onClick={toggleLike} aria-pressed={liked} aria-label={liked ? 'Unlike' : 'Like'}
          className={`flex items-center gap-1.5 ${liked ? 'text-red-600' : 'text-slate-600 hover:text-red-600'}`}>
          <Heart className="h-4 w-4" fill={liked ? 'currentColor' : 'none'} /> {likes.length}
        </button>
        <span className="flex items-center gap-1.5 text-slate-600">
          <MessageCircle className="h-4 w-4" /> {comments.length}
        </span>
      </div>
      {error && <p className="error-box mt-2">{error}</p>}

      <CommentSection postId={post._id} comments={comments} onAdded={(c) => setComments([...comments, c])} />
    </article>
  );
}
