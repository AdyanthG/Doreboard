import { useEffect, useState } from 'react';
import { getPosts } from '../api';
import PostCard from './PostCard';

export default function Feed({ hashtag, refreshSignal }) {
  const [posts, setPosts] = useState([]);

  const reload = async () => {
    const data = await getPosts(hashtag === 'all' ? undefined : hashtag);
    setPosts(data);
  };

  useEffect(() => { reload(); }, [hashtag, refreshSignal]);

  const updatePost = (p) => setPosts(prev => prev.map(x => x.id === p.id ? p : x));

  if (!posts.length) return <div className="card empty">No posts yet. Try creating one!</div>;

  return (
    <div className="card" role="feed">
      {posts.map(p => <PostCard key={p.id} post={p} onChange={updatePost} />)}
    </div>
  );
}
