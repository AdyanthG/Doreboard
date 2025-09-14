import { useEffect, useState } from 'react';
import { getTrending } from '../api';

export default function Trending({ onPick }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    let ok = true;
    getTrending(6).then(data => ok && setItems(data));
    return () => { ok = false; };
  }, []);

  if (!items.length) return null;

  return (
    <div className="card trending">
      <div className="hashtags" style={{paddingBottom: 6}}>
        {items.map(({ tag, count }) => (
          <button key={tag} className="tag" onClick={() => onPick(tag)}>
            #{tag} • {count}
          </button>
        ))}
      </div>
    </div>
  );
}
