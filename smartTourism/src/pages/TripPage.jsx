import ItineraryPlanner from '../components/ItineraryPlanner';
import WishlistPanel from '../components/WishlistPanel';
import { Map } from 'lucide-react';

export default function TripPage() {
  return (
    <div className="page-container">
      {/* Header */}
      <div className="animate-slide-up" style={styles.header}>
        <h1 style={styles.title}>
          <Map size={28} style={{ color: '#818cf8' }} />
          My Trip
        </h1>
        <p style={styles.subtitle}>
          Plan your days, save your favorite destinations, and keep everything organized.
        </p>
      </div>

      {/* Two-column layout */}
      <div style={styles.grid}>
        <div>
          <ItineraryPlanner />
        </div>
        <div>
          <WishlistPanel />
        </div>
      </div>
    </div>
  );
}

const styles = {
  header: {
    marginBottom: '2rem',
  },
  title: {
    fontSize: '1.75rem',
    fontWeight: 700,
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    marginBottom: '0.5rem',
  },
  subtitle: {
    fontSize: '0.9375rem',
    color: '#94a3b8',
    maxWidth: '500px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 0.8fr',
    gap: '1.5rem',
  },
};

// Responsive
if (typeof document !== 'undefined') {
  const id = 'trip-responsive';
  if (!document.getElementById(id)) {
    const s = document.createElement('style');
    s.id = id;
    s.textContent = `
      @media (max-width: 768px) {
        .page-container > div:last-child {
          grid-template-columns: 1fr !important;
        }
      }
    `;
    document.head.appendChild(s);
  }
}
