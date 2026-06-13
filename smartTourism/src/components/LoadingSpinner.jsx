import { Loader } from 'lucide-react';

export default function LoadingSpinner({ text = 'Loading...' }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '2.5rem', gap: '0.5rem' }}>
      <Loader size={24} color="#818cf8" style={{ animation: 'spin 1s linear infinite' }} />
      <p style={{ fontSize: '0.82rem', color: '#94a3b8' }}>{text}</p>
    </div>
  );
}
