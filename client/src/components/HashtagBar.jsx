const base = ['all','vandy','cs','memes','study','food','music'];

export default function HashtagBar({ active, onChange, tags = base }) {
  return (
    <div className="hashtags">
      {tags.map(t => {
        const k = t.toLowerCase();
        const is = (active ?? 'all') === k;
        return (
          <button
            key={k}
            className={`tag ${is ? 'active' : ''}`}
            onClick={() => onChange(k)}
            aria-pressed={is}
          >
            {k === 'all' ? 'All' : `#${k}`}
          </button>
        );
      })}
    </div>
  );
}
