import { useEffect, useRef, useState } from 'react';
import { createPost } from '../api';

const banned = ['damn', 'shit', 'fuck']; // tiny client-side guard

export default function Composer({ onPost }) {
  const [author, setAuthor] = useState('Adyanth');
  const [content, setContent] = useState('');
  const [busy, setBusy] = useState(false);
  const [warn, setWarn] = useState('');
  const btnRef = useRef(null);

  useEffect(() => {
    const lower = content.toLowerCase();
    const hit = banned.find(w => lower.includes(w));
    setWarn(hit ? 'Let’s keep it clean.' : '');
  }, [content]);

  // easter: pulse button when typing #anchor
  useEffect(() => {
    if (/#anchor\b/i.test(content) && btnRef.current) {
      btnRef.current.classList.remove('easter');
      void btnRef.current.offsetWidth;
      btnRef.current.classList.add('easter');
    }
  }, [content]);

  const submit = async (e) => {
    e.preventDefault();
    if (!content.trim() || warn) return;
    setBusy(true);
    try {
      const post = await createPost(author.trim() || 'Anon', content.trim());
      setContent('');
      onPost?.(post);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="card composer" role="form" aria-label="Create a post">
      <input
        className="author"
        value={author}
        onChange={e => setAuthor(e.target.value)}
        placeholder="Your name"
        maxLength={60}
      />
      <textarea
        className="input"
        rows={3}
        value={content}
        onChange={e => setContent(e.target.value)}
        placeholder="Share a take… use hashtags like #vandy #cs"
        maxLength={280}
      />
      <div className="actions">
        <div className="warn">{warn || <span style={{color:'var(--muted)'}}>{280 - content.length} chars left</span>}</div>
        <button
          ref={btnRef}
          className="btn"
          onClick={submit}
          disabled={busy || !content.trim() || !!warn}
        >
          {busy ? 'Posting…' : 'Post'}
        </button>
      </div>
    </div>
  );
}
