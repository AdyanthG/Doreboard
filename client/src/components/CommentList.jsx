import { useEffect, useState } from 'react';
import { addComment, deleteComment, getComments, patchComment } from '../api';

export default function CommentList({ postId }) {
  const [items, setItems] = useState([]);
  const [author, setAuthor] = useState('Adyanth');
  const [text, setText] = useState('');
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    let ok = true;
    getComments(postId).then(c => ok && setItems(c));
    return () => { ok = false; };
  }, [postId]);

  const submit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    const optimistic = { id: `tmp-${Date.now()}`, post_id: postId, author, content: text, created_at: new Date().toISOString() };
    setItems(prev => [...prev, optimistic]);
    setText('');
    try {
      const real = await addComment(postId, author.trim() || 'Anon', optimistic.content.trim());
      setItems(prev => prev.map(c => c.id === optimistic.id ? real : c));
    } catch {
      setItems(prev => prev.filter(c => c.id !== optimistic.id));
    }
  };

  const startEdit = (c) => { setEditing(c.id); setText(c.content); };
  const saveEdit = async (id) => {
    if (!text.trim()) return;
    const updated = await patchComment(postId, id, text.trim());
    setItems(prev => prev.map(c => c.id === id ? updated : c));
    setEditing(null); setText('');
  };
  const del = async (id) => {
    await deleteComment(postId, id);
    setItems(prev => prev.filter(c => c.id !== id));
  };

  return (
    <div>
      <div className="commentBox">
        <input className="author" value={author} onChange={e=>setAuthor(e.target.value)} placeholder="Name" />
        <input className="input" value={text} onChange={e=>setText(e.target.value)} placeholder={editing ? "Edit comment…" : "Write a comment…"} />
        {editing
          ? <button className="icon-btn" onClick={() => saveEdit(editing)}>Save</button>
          : <button className="icon-btn" onClick={submit}>Reply</button>}
      </div>
      <div className="commentList">
        {items.length === 0 && <div className="empty">No comments yet. Be first!</div>}
        {items.map(c => (
          <div className="commentItem" key={c.id}>
            <strong style={{color:'var(--text)'}}>{c.author}</strong> — {c.content}
            <span> </span>
            <button className="icon-btn" style={{padding:'2px 8px', fontSize:12}} onClick={() => startEdit(c)}>Edit</button>
            <button className="icon-btn" style={{padding:'2px 8px', fontSize:12}} onClick={() => del(c.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
