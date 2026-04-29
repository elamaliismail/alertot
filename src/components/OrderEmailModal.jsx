import { useMemo, useState } from 'react';
import { Mail, Send, X } from 'lucide-react';
import { sendSupplierEmail } from '../services/webhookService';
import { useToastStore } from '../store/useToastStore';
import MotionButton from './MotionButton';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

export default function OrderEmailModal({ product, onClose, onSubmit }) {
  const [email, setEmail] = useState(product?.supplier_email || '');
  const [loading, setLoading] = useState(false);
  const pushToast = useToastStore((state) => state.pushToast);
  const isValid = useMemo(() => EMAIL_REGEX.test(email.trim()), [email]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!isValid) return;

    setLoading(true);
    try {
      await sendSupplierEmail(email.trim(), product);
      pushToast({
        title: 'Email fournisseur collecté',
        message: `Commande en préparation pour ${product.product_name}`,
      });
      if (onSubmit) {
        onSubmit(email.trim());
      }
      onClose();
    } catch (error) {
      pushToast({
        title: 'Erreur email',
        message: error.message,
        type: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="premium-card w-full max-w-md p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ink">Commander pour {product.product_name}</h2>
          <button
            type="button"
            onClick={onClose}
            className="focus-ring rounded-lg p-1 hover:bg-slate-100"
            aria-label="Fermer"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="modalEmail" className="block text-sm font-medium text-ink">
              Email fournisseur
            </label>
            <div className="relative mt-2">
              <input
                id="modalEmail"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pl-10 text-sm shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/20"
                placeholder="contact@fournisseur.com"
                inputMode="email"
              />
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </div>
            {email && !isValid ? (
              <p className="mt-2 text-xs text-critical">Email invalide.</p>
            ) : null}
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="focus-ring flex-1 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-ink shadow-sm hover:bg-slate-50"
            >
              Annuler
            </button>
            <MotionButton
              type="submit"
              disabled={!isValid || loading}
              className="focus-ring flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary to-blue-400 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-blue-500/20 disabled:cursor-not-allowed disabled:from-slate-300 disabled:to-slate-300 disabled:shadow-none"
            >
              <Send size={16} />
              {loading ? 'Envoi...' : 'Commander'}
            </MotionButton>
          </div>
        </form>
      </div>
    </div>
  );
}
