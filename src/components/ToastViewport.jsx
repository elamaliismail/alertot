import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useToastStore } from '../store/useToastStore';

export default function ToastViewport() {
  const { toasts, removeToast } = useToastStore();

  return (
    <div className="fixed right-4 top-4 z-50 flex w-[min(360px,calc(100vw-2rem))] flex-col gap-2">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 50, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="glass-panel rounded-2xl p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-ink">{toast.title}</p>
                {toast.message ? <p className="mt-1 text-sm text-slate-500">{toast.message}</p> : null}
              </div>
              <button
                className="focus-ring rounded-xl p-1 text-slate-500 hover:bg-slate-100 hover:text-ink"
                type="button"
                onClick={() => removeToast(toast.id)}
                aria-label="Fermer"
              >
                <X size={16} />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
