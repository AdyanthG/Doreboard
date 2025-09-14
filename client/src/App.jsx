import { useState } from 'react';
import Header from './components/Header';
import Composer from './components/Composer';
import Feed from './components/Feed';
import HashtagBar from './components/HashtagBar';
import Trending from './components/Trending';
import './styles.css';

export default function App() {
  const [tag, setTag] = useState('all');
  const [refresh, setRefresh] = useState(0);

  return (
    <>
      <Header />
      <div className="container">
        <Composer onPost={() => setRefresh(r => r + 1)} />
        <div className="row" style={{marginTop:16}}>
          <div className="feedWrap">
            <div className="card">
              <HashtagBar active={tag} onChange={setTag} />
            </div>
            <div style={{height:12}}/>
            <Feed hashtag={tag} refreshSignal={refresh} />
          </div>
          <Trending onPick={(t) => setTag(t)} />
        </div>
      </div>
    </>
  );
}
