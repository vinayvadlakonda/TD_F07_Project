import { useNavigate } from 'react-router-dom';
import { Heart, MapPin, Globe, Users } from 'lucide-react';
import { useTrip } from '../context/TripContext';

export default function CountryCard({ country }) {
  const navigate = useNavigate();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useTrip();

  const name = country.name?.common || 'Unknown';
  const capital = country.capital?.[0] || '—';
  const region = country.region || '—';
  const population = country.population?.toLocaleString() || '—';
  const flag = country.flags?.svg || country.flags?.png || '';
  const cca3 = country.cca3;
  const liked = isInWishlist(cca3);

  return (
    <div className="glass fade-in" onClick={() => navigate(`/destination/${cca3}`, { state: { country } })}
      style={{ cursor: 'pointer', overflow: 'hidden', display: 'flex', flexDirection: 'column', transition: '0.2s' }}>

      <div style={{ position: 'relative', height: '150px', overflow: 'hidden', borderRadius: '1rem 1rem 0 0' }}>
        {flag && <img src={flag} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
        <button onClick={(e) => { e.stopPropagation(); liked ? removeFromWishlist(cca3) : addToWishlist(country); }}
          style={{
            position: 'absolute', top: '0.6rem', right: '0.6rem',
            background: 'rgba(0,0,0,0.4)', border: 'none', borderRadius: '50%',
            width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: liked ? '#f87171' : 'rgba(255,255,255,0.6)',
          }}>
          <Heart size={16} fill={liked ? '#f87171' : 'none'} />
        </button>
      </div>

      <div style={{ padding: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>{name}</h3>
        <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.78rem', color: '#94a3b8' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}><MapPin size={12} />{capital}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}><Globe size={12} />{region}</span>
        </div>
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: '#64748b' }}>
          <Users size={12} />{population}
        </span>
      </div>
    </div>
  );
}
