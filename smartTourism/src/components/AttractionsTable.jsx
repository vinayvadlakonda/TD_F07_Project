import { MapPin } from 'lucide-react';

export default function AttractionsTable({ attractions }) {
  if (!attractions?.length) {
    return (
      <div className="glass fade-in" style={{ padding: '2.5rem', textAlign: 'center' }}>
        <MapPin size={28} color="#64748b" />
        <p style={{ color: '#94a3b8', marginTop: '0.5rem' }}>No attractions to show.</p>
      </div>
    );
  }

  return (
    <div className="glass fade-in" style={{ padding: '1.25rem', overflow: 'hidden' }}>
      <h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '0.75rem' }}>Nearby Attractions</h3>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              {['Name', 'Category', 'Coordinates'].map(h => (
                <th key={h} style={{ textAlign: 'left', fontSize: '0.7rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {attractions.map((p, i) => (
              <tr key={i} style={{ background: i % 2 ? 'rgba(255,255,255,0.02)' : 'transparent' }}>
                <td style={{ padding: '0.6rem 0.75rem', fontSize: '0.82rem', fontWeight: 500 }}>{p.name || 'Unnamed'}</td>
                <td style={{ padding: '0.6rem 0.75rem' }}><span className="badge">{p.kinds?.split(',')[0] || 'Place'}</span></td>
                <td style={{ padding: '0.6rem 0.75rem', fontSize: '0.78rem', color: '#64748b', fontFamily: 'monospace' }}>{p.lat?.toFixed(4)}, {p.lon?.toFixed(4)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
