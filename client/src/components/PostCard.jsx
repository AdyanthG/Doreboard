function parseUtcMaybe(s) {
  if (!s) return new Date();
  if (s.includes('T')) return new Date(s);
  return new Date(s.replace(' ', 'T') + 'Z');
}


import { useState } from 'react';
import { likePost, unlikePost } from '../api';
import CommentList from './CommentList';

export default function PostCard({ post, onChange }) {
  const [liked, setLiked] = useState(false);

  const toggleLike = async () => {
    setLiked(v => !v);
    const fn = liked ? unlikePost : likePost;
    const updated = await fn(post.id);
    onChange?.(updated);
  };

  const date = new Intl.DateTimeFormat(undefined, {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: 'America/Chicago' //
      }).format(parseUtcMaybe(post.created_at));

  return (
    <article className="post">
      <div className="meta"><strong style={{color:'var(--text)'}}>{post.author}</strong> • {date}</div>
      <div className="content">{highlightHashtags(post.content)}</div>
      <div className="controls">
        <button className="icon-btn" onClick={toggleLike} aria-pressed={liked}>
          {liked ? '♥ Unlike' : '♡ Like'} · {post.likes_count}
        </button>
      </div>
      <CommentList postId={post.id} />
    </article>
  );
}

function highlightHashtags(text) {
  const parts = text.split(/(\#[a-zA-Z0-9_]+)/g);
  return parts.map((p, i) =>
    p.startsWith('#') ? <span key={i} style={{color:'var(--accent)'}}>{p}</span> : <span key={i}>{p}</span>
  );
}
