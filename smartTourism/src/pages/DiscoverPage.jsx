import { useState, useEffect } from 'react';
import { Search, Globe, TrendingUp, Sparkles } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import CountryCard from '../components/CountryCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { searchCountries, getAllCountries } from '../utils/api';

export default function DiscoverPage() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    loadFeatured();
  }, []);

  const loadFeatured = async () => {
    setLoading(true);
    setError('');
    setSearched(false);
    try {
      const all = await getAllCountries();
      setCountries(all.slice(0, 8));
    } catch {
      setError('Could not load countries.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    if (!query) {
      loadFeatured();
      return;
    }
    setLoading(true);
    setError('');
    setSearched(true);
    try {
      const results = await searchCountries(query);
      setCountries(results);
    } catch {
      setCountries([]);
      setError('No countries found.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <section style={styles.hero}>
        <div style={styles.heroBadge} className="badge">
          <Sparkles size={14} />
          Plan your adventure
        </div>
        <h1 style={styles.heroTitle}>
          Discover the <span className="gradient-text">World</span>
        </h1>
        <p style={styles.heroSub}>
          Search countries, check weather, explore attractions, and organize your trip.
        </p>

        <div style={styles.searchWrap}>
          <SearchBar onSearch={handleSearch} placeholder="Search destination..." />
        </div>
      </section>

      <div style={styles.sectionHeader}>
        <h2 style={styles.sectionTitle}>
          {searched ? (
            <>
              <Search size={20} /> Search Results
            </>
          ) : (
            <>
              <TrendingUp size={20} /> Popular Destinations
            </>
          )}
        </h2>
        {searched && (
          <button className="btn-ghost" onClick={loadFeatured} style={{ fontSize: '0.8rem' }}>
            <Globe size={14} />
            Show Popular
          </button>
        )}
      </div>

      {loading ? (
        <LoadingSpinner text="Searching..." />
      ) : error ? (
        <div className="glass" style={styles.errorBox}>
          <p>{error}</p>
        </div>
      ) : (
        <div style={styles.grid}>
          {countries.map((c) => (
            <CountryCard key={c.cca3} country={c} />
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  hero: {
    textAlign: 'center',
    padding: '2rem 0 3rem',
  },
  heroBadge: {
    marginBottom: '1rem',
    display: 'inline-flex',
  },
  heroTitle: {
    fontSize: 'clamp(2rem, 5vw, 3rem)',
    fontWeight: 800,
    lineHeight: 1.15,
    marginBottom: '0.75rem',
  },
  heroSub: {
    fontSize: '1rem',
    color: '#94a3b8',
    maxWidth: '540px',
    margin: '0 auto 2rem',
    lineHeight: 1.6,
  },
  searchWrap: {
    display: 'flex',
    justifyContent: 'center',
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
  },
  sectionTitle: {
    fontSize: '1.125rem',
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: '#f1f5f9',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '1.25rem',
  },
  errorBox: {
    padding: '2rem',
    textAlign: 'center',
    color: '#f87171',
  },
};
