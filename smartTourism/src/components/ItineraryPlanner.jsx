import { Calendar, Plus, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { useTrip } from '../context/TripContext';

export default function ItineraryPlanner() {
  const { itinerary, addDay, removeDay, clearItinerary } = useTrip();
  const [activity, setActivity] = useState('');
  const [dayNum, setDayNum] = useState(1);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!activity.trim()) return;
    addDay({ day: dayNum, activity: activity.trim() });
    setActivity('');
    setDayNum(prev => prev + 1);
  };

  const grouped = itinerary.reduce((acc, item) => {
    const d = item.day || 1;
    if (!acc[d]) acc[d] = [];
    acc[d].push(item);
    return acc;
  }, {});

  return (
    <div className="glass fade-in" style={{ padding: '1.25rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Calendar size={18} /> Trip Itinerary
        </h3>
        {itinerary.length > 0 && (
          <button onClick={clearItinerary} className="btn-ghost" style={{ padding: '0.3rem 0.6rem', fontSize: '0.72rem' }}>
            <X size={12} /> Clear
          </button>
        )}
      </div>

      <form onSubmit={handleAdd} style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '1.25rem', alignItems: 'flex-end' }}>
        <div>
          <p style={{ fontSize: '0.7rem', color: '#64748b', marginBottom: '0.2rem' }}>Day</p>
          <input type="number" min="1" className="input" value={dayNum}
            onChange={(e) => setDayNum(Number(e.target.value))} style={{ width: '60px', textAlign: 'center' }} />
        </div>
        <input type="text" className="input" placeholder="Visit Senso-ji Temple"
          value={activity} onChange={(e) => setActivity(e.target.value)} style={{ flex: 1 }} />
        <button type="submit" className="btn"><Plus size={16} /> Add</button>
      </form>

      {Object.keys(grouped).length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {Object.keys(grouped).sort((a, b) => a - b).map(day => (
            <div key={day}>
              <span style={{
                display: 'inline-block', padding: '0.2rem 0.6rem', borderRadius: '9999px',
                fontSize: '0.7rem', fontWeight: 600, marginBottom: '0.4rem',
                background: 'rgba(99,102,241,0.15)', color: '#a5b4fc',
              }}>Day {day}</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', paddingLeft: '0.75rem', borderLeft: '2px solid rgba(99,102,241,0.2)' }}>
                {grouped[day].map(item => (
                  <div key={item.id} style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '0.5rem 0.6rem', background: 'rgba(255,255,255,0.03)', borderRadius: '0.5rem',
                  }}>
                    <span style={{ fontSize: '0.82rem', color: '#cbd5e1' }}>{item.activity}</span>
                    <button onClick={() => removeDay(item.id)}
                      style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', display: 'flex' }}>
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ fontSize: '0.82rem', color: '#64748b', textAlign: 'center', padding: '1.5rem 0' }}>
          No plans yet.
        </p>
      )}
    </div>
  );
}
