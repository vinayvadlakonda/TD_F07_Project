import { useState } from 'react';
import { DollarSign, Plus, Trash2, AlertTriangle } from 'lucide-react';
import { useTrip } from '../context/TripContext';

const categories = ['Flights', 'Hotel', 'Food', 'Transport', 'Activities', 'Other'];

export default function BudgetCalculator() {
  const { budget, budgetTotal, setBudgetLimit, addBudgetItem, removeBudgetItem } = useTrip();
  const [category, setCategory] = useState('Flights');
  const [label, setLabel] = useState('');
  const [amount, setAmount] = useState('');

  const overBudget = budget.limit > 0 && budgetTotal > budget.limit;
  const pct = budget.limit > 0 ? Math.min((budgetTotal / budget.limit) * 100, 100) : 0;

  const handleAdd = (e) => {
    e.preventDefault();
    if (!label.trim() || !amount) return;
    addBudgetItem({ category, label: label.trim(), amount: Number(amount) });
    setLabel('');
    setAmount('');
  };

  return (
    <div className="glass fade-in" style={{ padding: '1.25rem' }}>
      <h3 style={{ fontSize: '1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '1rem' }}>
        <DollarSign size={18} /> Travel Budget
      </h3>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
        <span style={{ fontSize: '0.8rem', color: '#94a3b8', whiteSpace: 'nowrap' }}>Budget Limit ($)</span>
        <input type="number" className="input" style={{ maxWidth: '160px' }}
          value={budget.limit || ''} onChange={(e) => setBudgetLimit(e.target.value)} placeholder="Limit" />
      </div>

      {budget.limit > 0 && (
        <div style={{ marginBottom: '1rem' }}>
          <div style={{ width: '100%', height: '7px', borderRadius: '4px', background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
            <div style={{ height: '100%', borderRadius: '4px', width: `${pct}%`, transition: '0.4s',
              background: overBudget ? '#f87171' : 'linear-gradient(90deg, #6366f1, #818cf8)' }} />
          </div>
          <div style={{ display: 'flex', gap: '0.3rem', marginTop: '0.4rem', fontSize: '0.82rem', fontWeight: 600 }}>
            <span style={{ color: overBudget ? '#f87171' : '#f1f5f9' }}>${budgetTotal.toLocaleString()}</span>
            <span style={{ color: '#64748b' }}>/ ${budget.limit.toLocaleString()}</span>
          </div>
          {overBudget && (
            <p style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginTop: '0.3rem', color: '#fbbf24', fontSize: '0.78rem' }}>
              <AlertTriangle size={14} /> Over budget!
            </p>
          )}
        </div>
      )}

      <form onSubmit={handleAdd} style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="input" style={{ width: '120px' }}>
          {categories.map(c => <option key={c} value={c} style={{ background: '#1a1a3e' }}>{c}</option>)}
        </select>
        <input type="text" className="input" placeholder="What for?" value={label} onChange={(e) => setLabel(e.target.value)} style={{ flex: 1 }} />
        <input type="number" className="input" placeholder="$" value={amount} onChange={(e) => setAmount(e.target.value)} style={{ width: '90px' }} />
        <button type="submit" className="btn" style={{ padding: '0.5rem' }}><Plus size={16} /></button>
      </form>

      {budget.items.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', maxHeight: '280px', overflowY: 'auto' }}>
          {budget.items.map(item => (
            <div key={item.id} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '0.6rem 0.75rem', background: 'rgba(255,255,255,0.03)', borderRadius: '0.6rem',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <span className="badge">{item.category}</span>
                <span style={{ fontSize: '0.82rem', color: '#cbd5e1' }}>{item.label}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>${Number(item.amount).toLocaleString()}</span>
                <button onClick={() => removeBudgetItem(item.id)}
                  style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', display: 'flex' }}>
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
