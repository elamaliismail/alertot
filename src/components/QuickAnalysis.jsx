import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity } from 'lucide-react';
import { formatDOS } from '../utils/stockUtils';

export default function QuickAnalysis({ product }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="focus-ring rounded-xl border border-slate-200 bg-white p-2 text-slate-500 shadow-sm hover:bg-slate-50 hover:text-ink"
        aria-label="Analyse rapide"
      >
        <Activity size={16} />
      </button>
      <AnimatePresence>
        {open ? (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.96 }}
          className="glass-panel absolute right-0 z-20 mt-2 w-72 rounded-2xl p-4"
        >
          <p className="text-sm font-semibold text-ink">Analyse rapide</p>
          <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
            <div>
              <dt className="text-slate-500">DOS</dt>
              <dd className="font-semibold text-ink">{formatDOS(product.dos)}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Lead time</dt>
              <dd className="font-semibold text-ink">{product.lead_time_days} j</dd>
            </div>
            <div>
              <dt className="text-slate-500">Safety stock</dt>
              <dd className="font-semibold text-ink">{product.safety_stock}</dd>
            </div>
            <div>
              <dt className="text-slate-500">A commander</dt>
              <dd className="font-semibold text-ink">{product.reorderQuantity}</dd>
            </div>
          </dl>
        </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
