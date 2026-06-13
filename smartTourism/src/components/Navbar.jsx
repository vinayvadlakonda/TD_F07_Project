import { NavLink } from 'react-router-dom';
import { Compass, Map, Briefcase, User } from 'lucide-react';

const links = [
  { to: '/', label: 'Discover', icon: Compass },
  { to: '/trip', label: 'My Trip', icon: Map },
  { to: '/budget', label: 'Budget', icon: Briefcase },
  { to: '/profile', label: 'Profile', icon: User },
];

export default function Navbar() {
  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 50,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0.75rem 2rem',
      background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(14px)',
      borderBottom: '1px solid rgba(255,255,255,0.08)',
    }}>
      <NavLink to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <span style={{ fontSize: '1.4rem' }}>✈</span>
        <span className="gradient-text" style={{ fontSize: '1.15rem', fontWeight: 700 }}>Smart Tourism</span>
      </NavLink>

      <div style={{ display: 'flex', gap: '0.25rem' }}>
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} style={({ isActive }) => ({
            display: 'flex', alignItems: 'center', gap: '0.35rem',
            padding: '0.45rem 0.9rem', borderRadius: '0.75rem',
            color: isActive ? '#f1f5f9' : '#94a3b8',
            background: isActive ? 'rgba(99,102,241,0.15)' : 'transparent',
            textDecoration: 'none', fontSize: '0.85rem', fontWeight: 500,
            transition: '0.2s',
          })}>
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
