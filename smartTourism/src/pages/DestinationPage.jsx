import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Heart,
  Globe,
  MapPin,
  Users,
  Languages,
  Banknote,
  Flag,
} from 'lucide-react';
import WeatherCard from '../components/WeatherCard';
import AttractionsTable from '../components/AttractionsTable';
import LoadingSpinner from '../components/LoadingSpinner';
import { useTrip } from '../context/TripContext';
import { getCountryByCode, getWeatherForecast, getAttractions } from '../utils/api';

export default function DestinationPage() {
  const { code } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useTrip();

  const [country, setCountry] = useState(location.state?.country || null);
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [attractions, setAttractions] = useState([]);
  const [loading, setLoading] = useState(!country);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [attractionsLoading, setAttractionsLoading] = useState(false);

  useEffect(() => {
    if (!country && code) {
      setLoading(true);
      getCountryByCode(code)
        .then((data) => setCountry(data))
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [code, country]);

  useEffect(() => {
    if (!country) return;
    const [lat, lon] = country.latlng || [];
    if (!lat || !lon) return;

    setWeatherLoading(true);
    getWeatherForecast(lat, lon)
      .then((data) => {
        const current = data.list?.[0];
        if (current) {
          setWeather({
            temp: Math.round(current.main.temp),
            condition: current.weather?.[0]?.description || '',
            humidity: current.main.humidity,
            wind: current.wind?.speed,
            feelsLike: Math.round(current.main.feels_like),
          });
        }
        const days = [];
        const seen = new Set();
        for (const item of data.list || []) {
          const date = item.dt_txt?.split(' ')[0];
          if (date && !seen.has(date)) {
            seen.add(date);
            days.push({
              date: new Date(date).toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric' }),
              temp: Math.round(item.main.temp),
              condition: item.weather?.[0]?.description || '',
            });
          }
          if (days.length >= 5) break;
        }
        setForecast(days);
      })
      .catch(() => {})
      .finally(() => setWeatherLoading(false));

    setAttractionsLoading(true);
    getAttractions(lat, lon)
      .then((data) => {
        const places = (data || [])
          .map((f) => ({
            name: f.name,
            kinds: f.kinds || '',
            lat: f.lat,
            lon: f.lon,
          }))
          .filter((p) => p.name);
        setAttractions(places);
      })
      .catch(() => {})
      .finally(() => setAttractionsLoading(false));
  }, [country]);

  if (loading) return <LoadingSpinner text="Loading..." />;

  if (!country) {
    return (
      <div className="page-container" style={{ textAlign: 'center', padding: '4rem 0' }}>
        <p style={{ color: '#94a3b8' }}>Country not found.</p>
        <button className="btn" style={{ marginTop: '1rem' }} onClick={() => navigate('/')}>
          Go Back
        </button>
      </div>
    );
  }

  const name = country.name?.common || 'Unknown';
  const official = country.name?.official || name;
  const capital = country.capital?.[0] || '—';
  const region = country.region || '—';
  const subregion = country.subregion || '';
  const population = country.population?.toLocaleString() || '—';
  const flag = country.flags?.svg || country.flags?.png || '';
  const cca3 = country.cca3;
  const liked = isInWishlist(cca3);

  const langs = country.languages ? Object.values(country.languages).join(', ') : '—';
  const currencies = country.currencies
    ? Object.values(country.currencies)
        .map((c) => `${c.name} (${c.symbol || ''})`)
        .join(', ')
    : '—';

  return (
    <div className="page-container">
      <button className="btn-ghost" onClick={() => navigate(-1)} style={{ marginBottom: '1.5rem' }}>
        <ArrowLeft size={18} />
        Back
      </button>

      <div className="glass" style={styles.header}>
        <div style={styles.headerTop}>
          {flag && <img src={flag} alt={name} style={styles.flagLarge} />}
          <div style={styles.headerInfo}>
            <h1 style={styles.countryName}>{name}</h1>
            <p style={styles.official}>{official}</p>
            <div style={styles.tags}>
              <span className="badge"><Globe size={12} /> {region}</span>
              {subregion && <span className="badge">{subregion}</span>}
            </div>
          </div>
          <button
            onClick={() => (liked ? removeFromWishlist(cca3) : addToWishlist(country))}
            className={liked ? 'btn' : 'btn-ghost'}
            style={{ alignSelf: 'flex-start' }}
          >
            <Heart size={18} fill={liked ? 'white' : 'none'} />
            {liked ? 'Saved' : 'Save'}
          </button>
        </div>

        <div style={styles.stats}>
          <div style={styles.statItem}>
            <MapPin size={16} style={{ color: '#818cf8' }} />
            <div>
              <p style={styles.statLabel}>Capital</p>
              <p style={styles.statValue}>{capital}</p>
            </div>
          </div>
          <div style={styles.statItem}>
            <Users size={16} style={{ color: '#22d3ee' }} />
            <div>
              <p style={styles.statLabel}>Population</p>
              <p style={styles.statValue}>{population}</p>
            </div>
          </div>
          <div style={styles.statItem}>
            <Languages size={16} style={{ color: '#34d399' }} />
            <div>
              <p style={styles.statLabel}>Languages</p>
              <p style={styles.statValue}>{langs}</p>
            </div>
          </div>
          <div style={styles.statItem}>
            <Banknote size={16} style={{ color: '#fbbf24' }} />
            <div>
              <p style={styles.statLabel}>Currency</p>
              <p style={styles.statValue}>{currencies}</p>
            </div>
          </div>
        </div>
      </div>

      <div style={styles.twoCol}>
        <div style={styles.colLeft}>
          <h2 style={styles.sectionTitle}>
            <Flag size={18} /> Weather
          </h2>
          {weatherLoading ? (
            <LoadingSpinner text="Weather..." />
          ) : weather ? (
            <WeatherCard weather={weather} forecast={forecast} />
          ) : (
            <div className="glass" style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
              <p>Weather not available.</p>
            </div>
          )}
        </div>

        <div style={styles.colRight}>
          <h2 style={styles.sectionTitle}>
            <MapPin size={18} /> Attractions
          </h2>
          {attractionsLoading ? (
            <LoadingSpinner text="Places..." />
          ) : (
            <AttractionsTable attractions={attractions} />
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  header: {
    padding: '1.5rem',
    marginBottom: '2rem',
  },
  headerTop: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '1.5rem',
    flexWrap: 'wrap',
  },
  flagLarge: {
    width: '120px',
    height: '80px',
    borderRadius: '0.5rem',
    objectFit: 'cover',
    border: '1px solid rgba(255,255,255,0.08)',
  },
  headerInfo: {
    flex: 1,
    minWidth: '200px',
  },
  countryName: {
    fontSize: '1.75rem',
    fontWeight: 700,
    marginBottom: '0.25rem',
  },
  official: {
    fontSize: '0.875rem',
    color: '#94a3b8',
    marginBottom: '0.5rem',
  },
  tags: {
    display: 'flex',
    gap: '0.5rem',
    flexWrap: 'wrap',
  },
  stats: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
    marginTop: '1.5rem',
    paddingTop: '1.25rem',
    borderTop: '1px solid rgba(255,255,255,0.06)',
  },
  statItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  statLabel: {
    fontSize: '0.75rem',
    color: '#64748b',
    fontWeight: 500,
  },
  statValue: {
    fontSize: '0.875rem',
    color: '#f1f5f9',
    fontWeight: 500,
  },
  twoCol: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1.5rem',
  },
  colLeft: {},
  colRight: {},
  sectionTitle: {
    fontSize: '1rem',
    fontWeight: 600,
    color: '#f1f5f9',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginBottom: '1rem',
  },
};

if (typeof document !== 'undefined') {
  const id = 'destination-responsive';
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
