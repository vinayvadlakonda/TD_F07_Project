import { useState } from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({ onSearch, placeholder = 'Search...' }) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch?.(query.trim());
  };

  return (
    <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '560px' }}>
      <div className="glass" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.4rem 0.75rem' }}>
        <Search size={18} color="#94a3b8" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          style={{
            flex: 1, background: 'transparent', border: 'none', outline: 'none',
            color: '#f1f5f9', fontSize: '0.9rem', fontFamily: 'Inter, sans-serif',
          }}
        />
        {query && (
          <button type="button" onClick={() => { setQuery(''); onSearch?.(''); }}
            style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', display: 'flex' }}>
            <X size={15} />
          </button>
        )}
        <button type="submit" className="btn" style={{ padding: '0.4rem 1rem' }}>Search</button>
      </div>
    </form>
  );
}
