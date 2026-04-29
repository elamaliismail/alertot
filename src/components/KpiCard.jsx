import { motion } from 'framer-motion';
import AnimatedCounter from './AnimatedCounter';

export default function KpiCard({ title, value, helper, icon: Icon, tone = 'ink' }) {
  const toneMap = {
    critical: 'text-critical bg-red-500/10 ring-red-500/20',
    warning: 'text-warning bg-orange-500/10 ring-orange-500/20',
    safe: 'text-safe bg-green-500/10 ring-green-500/20',
    ink: 'text-primary bg-blue-500/10 ring-blue-500/20',
  };
  const match = String(value).match(/^(\d+)(.*)$/);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.025, y: -4 }}
      transition={{ type: 'spring', stiffness: 240, damping: 22 }}
      className="premium-card relative overflow-hidden p-5"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-semibold tracking-normal text-ink">
            {match ? <AnimatedCounter value={match[1]} suffix={match[2]} /> : value}
          </p>
        </div>
        {Icon ? (
          <span className={`rounded-xl p-3 ring-1 ${toneMap[tone]}`}>
            <Icon size={18} aria-hidden="true" />
          </span>
        ) : null}
      </div>
      {helper ? <p className="mt-4 text-sm text-slate-500">{helper}</p> : null}
    </motion.article>
  );
}
