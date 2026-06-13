import { Heart, Trash2, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTrip } from '../context/TripContext';

export default function WishlistPanel() {
  const { wishlist, removeFromWishlist } = useTrip();
  const navigate = useNavigate();

  return (
    <div className="glass fade-in" style={{ padding: '1.25rem' }}>
      <h3 style={{ fontSize: '1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.75rem' }}>
        <Heart size={18} color="#f87171" /> Saved Wishlist
      </h3>

      {wishlist.length === 0 ? (
        <p style={{ fontSize: '0.82rem', color: '#64748b', textAlign: 'center', padding: '1.5rem 0' }}>
          No saved destinations.
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', maxHeight: '380px', overflowY: 'auto' }}>
          {wishlist.map(c => (
            <div key={c.cca3} onClick={() => navigate(`/destination/${c.cca3}`, { state: { country: c } })}
              style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '0.6rem 0.75rem', background: 'rgba(255,255,255,0.03)', borderRadius: '0.6rem',
                cursor: 'pointer', transition: '0.2s',
              }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                {c.flags?.svg && <img src={c.flags.svg} alt="" style={{ width: '32px', height: '20px', borderRadius: '3px', objectFit: 'cover' }} />}
                <div>
                  <p style={{ fontSize: '0.82rem', fontWeight: 600 }}>{c.name?.common}</p>
                  <p style={{ fontSize: '0.7rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                    <MapPin size={10} /> {c.capital?.[0] || '—'} · {c.region}
                  </p>
                </div>
              </div>
              <button onClick={(e) => { e.stopPropagation(); removeFromWishlist(c.cca3); }}
                style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', display: 'flex' }}>
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
