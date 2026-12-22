import { useEffect, useState } from 'react';

interface Props {
  username?: string;
  limit?: number;
}

export default function InstagramFeed({ username = 'amblaltrama', limit = 6 }: Props) {
  const [posts, setPosts] = useState<Array<{id: string; image: string; link: string; caption?: string}>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Placeholder: en producció usar Instagram Basic Display API o Instafeed.js
    // Per ara, mostrar placeholders
    const mockPosts = Array.from({ length: limit }, (_, i) => ({
      id: `mock-${i}`,
      image: `/images/instagram-placeholder-${(i % 3) + 1}.svg`,
      link: `https://instagram.com/${username}`,
      caption: `Post de @${username} #${i + 1}`
    }));
    
    setTimeout(() => {
      setPosts(mockPosts);
      setLoading(false);
    }, 500);
  }, [username, limit]);

  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3" role="list" aria-label="Instagram feed">
        {Array.from({ length: limit }).map((_, i) => (
          <div key={i} className="aspect-square bg-glamxet-sand animate-pulse rounded-lg" role="listitem" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8 text-glamxet-charcoalLight">
        <p>No s'han pogut carregar els posts d'Instagram.</p>
        <a href={`https://instagram.com/${username}`} target="_blank" rel="noopener noreferrer" className="btn-outline mt-4 inline-block">
          Veure a Instagram →
        </a>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3" role="list" aria-label={`Posts de @${username}`}>
      {posts.map((post) => (
        <a 
          key={post.id} 
          href={post.link} 
          target="_blank" 
          rel="noopener noreferrer"
          className="aspect-square relative overflow-hidden rounded-lg group block"
          role="listitem"
          aria-label={post.caption}
        >
          <img 
            src={post.image} 
            alt={post.caption || `Post d'Instagram de @${username}`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-glamxet-charcoal/0 group-hover:bg-glamxet-charcoal/40 transition-colors duration-300 flex items-center justify-center">
            <svg className="w-10 h-10 text-glamxet-cream opacity-0 group-hover:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689-.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.441s.645 1.441 1.441 1.441c.795 0 1.439-.645 1.439-1.441s-.644-1.441-1.439-1.441z"/>
            </svg>
          </div>
        </a>
      ))}
    </div>
  );
}