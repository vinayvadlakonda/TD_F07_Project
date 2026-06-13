import { CloudSun, Droplets, Wind, Thermometer } from 'lucide-react';

export default function WeatherCard({ weather, forecast }) {
  return (
    <div className="glass fade-in" style={{ padding: '1.25rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <CloudSun size={40} color="#fbbf24" />
          <div>
            <p style={{ fontSize: '1.75rem', fontWeight: 700, lineHeight: 1 }}>{weather?.temp ?? '--'}°C</p>
            <p style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'capitalize' }}>{weather?.condition || 'No data'}</p>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.78rem', color: '#cbd5e1' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Droplets size={14} color="#22d3ee" />{weather?.humidity ?? '--'}%</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Wind size={14} color="#94a3b8" />{weather?.wind ?? '--'} m/s</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Thermometer size={14} color="#f87171" />Feels {weather?.feelsLike ?? '--'}°</span>
        </div>
      </div>

      {forecast?.length > 0 && (
        <>
          <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)', margin: '1rem 0' }} />
          <p style={{ fontSize: '0.7rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.6rem' }}>5-Day Forecast</p>
          <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto' }}>
            {forecast.slice(0, 5).map((day, i) => (
              <div key={i} style={{
                flex: '1 0 64px', minWidth: '64px', display: 'flex', flexDirection: 'column',
                alignItems: 'center', gap: '0.3rem', padding: '0.6rem 0.4rem',
                background: 'rgba(255,255,255,0.03)', borderRadius: '0.6rem',
              }}>
                <p style={{ fontSize: '0.7rem', color: '#94a3b8' }}>{day.date}</p>
                <CloudSun size={18} color="#818cf8" />
                <p style={{ fontSize: '0.8rem', fontWeight: 600 }}>{day.temp}°</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
