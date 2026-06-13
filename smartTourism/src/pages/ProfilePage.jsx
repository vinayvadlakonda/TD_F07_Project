import { User, Heart, Calendar, DollarSign, Trash2 } from 'lucide-react';
import { useTrip } from '../context/TripContext';

export default function ProfilePage() {
  const { wishlist, itinerary, budget, budgetTotal } = useTrip();

  const stats = [
    {
      icon: Heart,
      label: 'Saved Countries',
      value: wishlist.length,
      color: '#f87171',
    },
    {
      icon: Calendar,
      label: 'Planned Activities',
      value: itinerary.length,
      color: '#818cf8',
    },
    {
      icon: DollarSign,
      label: 'Total Spent',
      value: `$${budgetTotal.toLocaleString()}`,
      color: '#34d399',
    },
    {
      icon: DollarSign,
      label: 'Budget Limit',
      value: budget.limit > 0 ? `$${budget.limit.toLocaleString()}` : 'Not set',
      color: '#fbbf24',
    },
  ];

  const handleClearAll = () => {
    if (window.confirm('This will clear all your saved data (wishlist, itinerary, budget). Are you sure?')) {
      localStorage.removeItem('st_wishlist');
      localStorage.removeItem('st_itinerary');
      localStorage.removeItem('st_budget');
      window.location.reload();
    }
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="animate-slide-up" style={styles.header}>
        <div style={styles.avatar}>
          <User size={36} />
        </div>
        <div>
          <h1 style={styles.title}>Traveler</h1>
          <p style={styles.subtitle}>Your trip stats at a glance.</p>
        </div>
      </div>

      {/* Stats grid */}
      <div style={styles.statsGrid} className="animate-fade-in">
        {stats.map((s, i) => (
          <div key={i} className="glass glass-hover" style={styles.statCard}>
            <s.icon size={24} style={{ color: s.color }} />
            <p style={styles.statValue}>{s.value}</p>
            <p style={styles.statLabel}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* API Keys info */}
      <div className="glass animate-fade-in" style={styles.apiSection}>
        <h2 style={styles.sectionTitle}>API Configuration</h2>
        <p style={styles.apiText}>
          To get live weather and attraction data, add your API keys to a <code style={styles.code}>.env</code> file in the project root:
        </p>
        <div style={styles.codeBlock}>
          <code>
            VITE_WEATHER_API_KEY=your_openweathermap_key<br />
            VITE_OPENTRIPMAP_API_KEY=your_opentripmap_key
          </code>
        </div>
        <p style={styles.apiHint}>
          Get free keys from{' '}
          <a href="https://openweathermap.org/api" target="_blank" rel="noopener noreferrer" style={styles.link}>
            OpenWeatherMap
          </a>{' '}
          and{' '}
          <a href="https://opentripmap.io/product" target="_blank" rel="noopener noreferrer" style={styles.link}>
            OpenTripMap
          </a>
          . Country data works without any keys.
        </p>
      </div>

      {/* Danger Zone */}
      <div className="glass animate-fade-in" style={styles.dangerZone}>
        <h2 style={{ ...styles.sectionTitle, color: '#f87171' }}>Danger Zone</h2>
        <p style={styles.apiText}>Clear all your saved data including wishlist, itinerary, and budget.</p>
        <button onClick={handleClearAll} style={styles.dangerBtn}>
          <Trash2 size={16} />
          Clear All Data
        </button>
      </div>
    </div>
  );
}

const styles = {
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.25rem',
    marginBottom: '2rem',
  },
  avatar: {
    width: '72px',
    height: '72px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
  },
  title: {
    fontSize: '1.75rem',
    fontWeight: 700,
  },
  subtitle: {
    fontSize: '0.9375rem',
    color: '#94a3b8',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '1rem',
    marginBottom: '2rem',
  },
  statCard: {
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.5rem',
    textAlign: 'center',
  },
  statValue: {
    fontSize: '1.5rem',
    fontWeight: 700,
    color: '#f1f5f9',
  },
  statLabel: {
    fontSize: '0.8125rem',
    color: '#64748b',
  },
  apiSection: {
    padding: '1.5rem',
    marginBottom: '1.5rem',
  },
  sectionTitle: {
    fontSize: '1.1rem',
    fontWeight: 600,
    marginBottom: '0.75rem',
  },
  apiText: {
    fontSize: '0.875rem',
    color: '#94a3b8',
    lineHeight: 1.6,
    marginBottom: '0.75rem',
  },
  code: {
    background: 'rgba(99, 102, 241, 0.15)',
    padding: '0.15rem 0.4rem',
    borderRadius: '4px',
    fontSize: '0.8125rem',
    color: '#a5b4fc',
  },
  codeBlock: {
    background: 'rgba(0,0,0,0.3)',
    padding: '1rem',
    borderRadius: '0.75rem',
    fontSize: '0.8125rem',
    color: '#94a3b8',
    fontFamily: 'monospace',
    marginBottom: '0.75rem',
    overflowX: 'auto',
  },
  apiHint: {
    fontSize: '0.8125rem',
    color: '#64748b',
  },
  link: {
    color: '#818cf8',
    textDecoration: 'none',
  },
  dangerZone: {
    padding: '1.5rem',
    borderColor: 'rgba(248, 113, 113, 0.2)',
  },
  dangerBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    background: 'rgba(248, 113, 113, 0.15)',
    color: '#f87171',
    border: '1px solid rgba(248, 113, 113, 0.3)',
    borderRadius: '0.75rem',
    padding: '0.625rem 1.25rem',
    fontSize: '0.875rem',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
};
