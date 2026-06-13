import BudgetCalculator from '../components/BudgetCalculator';
import { Briefcase } from 'lucide-react';

export default function BudgetPage() {
  return (
    <div className="page-container">
      {/* Header */}
      <div className="animate-slide-up" style={styles.header}>
        <h1 style={styles.title}>
          <Briefcase size={28} style={{ color: '#818cf8' }} />
          Budget Planner
        </h1>
        <p style={styles.subtitle}>
          Track your travel expenses. Set a limit, add your costs, and stay on top of your spending.
        </p>
      </div>

      <div style={styles.wrapper}>
        <BudgetCalculator />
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
  wrapper: {
    maxWidth: '720px',
  },
};
