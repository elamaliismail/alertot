import { RISK_LEVELS } from '../constants/risk';

export default function RiskBadge({ level }) {
  const config = RISK_LEVELS[level] ?? RISK_LEVELS.SAFE;
  const tone = {
    CRITICAL: 'bg-red-50 text-red-700 ring-red-200 shadow-red-500/10',
    WARNING: 'bg-orange-50 text-orange-700 ring-orange-200 shadow-orange-500/10',
    SAFE: 'bg-green-50 text-green-700 ring-green-200 shadow-green-500/10',
  };

  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 shadow-lg ${tone[level]}`}>
      {config.label}
    </span>
  );
}
