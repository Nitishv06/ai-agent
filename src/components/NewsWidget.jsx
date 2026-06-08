import React, { useEffect, useState } from 'react';
import { Newspaper, ExternalLink } from 'lucide-react';

const NewsWidget = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        // Using Google News RSS feed converted to JSON to fetch Hyderabad-specific tech news
        const res = await fetch('https://api.rss2json.com/v1/api.json?rss_url=https%3A%2F%2Fnews.google.com%2Frss%2Fsearch%3Fq%3Dhyderabad%2Btechnology%26hl%3Den-IN%26gl%3DIN%26ceid%3DIN%3Aen');
        const data = await res.json();
        setNews(data.items.slice(0, 4));
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch news", err);
        setLoading(false);
      }
    };
    
    fetchNews();
  }, []);

  return (
    <div className="glass-panel glass-panel-interactive widget-wide" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <Newspaper color="#b026ff" />
        <h3 style={{ margin: 0, color: 'var(--text-secondary)' }}>Hyderabad Tech News</h3>
      </div>

      {loading ? (
        <div style={{ padding: '2rem', textAlign: 'center' }}>Loading news...</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          {news.map((article, idx) => {
            const hasSource = article.title.lastIndexOf(' - ') > 0;
            const title = hasSource ? article.title.substring(0, article.title.lastIndexOf(' - ')) : article.title;
            const source = hasSource ? article.title.substring(article.title.lastIndexOf(' - ') + 3) : 'Google News';
            
            return (
              <a 
                key={idx} 
                href={article.link} 
                target="_blank" 
                rel="noreferrer"
                style={{ 
                  display: 'block',
                  textDecoration: 'none',
                  color: 'inherit',
                  background: 'rgba(255,255,255,0.02)',
                  padding: '1rem',
                  borderRadius: '8px',
                  transition: 'background 0.2s',
                  border: '1px solid transparent'
                }}
                onMouseOver={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}
                onMouseOut={e => e.currentTarget.style.borderColor = 'transparent'}
              >
                <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.95rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {title}
                </h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                  <span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', maxWidth: '80%' }}>{source}</span>
                  <ExternalLink size={14} />
                </div>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default NewsWidget;
