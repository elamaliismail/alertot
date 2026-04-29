import { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Mail } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import RiskBadge from '../components/RiskBadge';
import { sendEmail } from '../services/emailService';
import { useToastStore } from '../store/useToastStore';
import { formatDOS } from '../utils/stockUtils';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

export default function Supplier() {
  const location = useLocation();
  const selectedProduct = location.state?.product;
  const [email, setEmail] = useState(selectedProduct?.supplier_email || '');
  const [loading, setLoading] = useState(false);
  const pushToast = useToastStore((state) => state.pushToast);
  const isValid = useMemo(() => EMAIL_REGEX.test(email.trim()), [email]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!isValid) return;
    setLoading(true);
    try {
      await sendEmail(email.trim());
      pushToast({ title: 'Email fournisseur envoye', message: email.trim() });
      setEmail('');
    } catch (error) {
      pushToast({ title: 'Erreur email', message: error.message, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHeader title="Fournisseur"/>
      <form onSubmit={handleSubmit} className="premium-card mx-auto max-w-xl p-6">
        {selectedProduct ? (
          <div className="mb-5 rounded-2xl border border-blue-100 bg-blue-50 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase text-blue-600">Commande selectionnee</p>
                <h2 className="mt-1 text-lg font-semibold text-ink">{selectedProduct.product_name}</h2>
                <p className="mt-1 text-sm text-slate-500">{selectedProduct.product_id}</p>
              </div>
              <RiskBadge level={selectedProduct.riskLevel} />
            </div>
            <dl className="mt-4 grid grid-cols-3 gap-3 text-sm">
              <div>
                <dt className="text-slate-500">Stock</dt>
                <dd className="font-semibold text-ink">{selectedProduct.current_stock}</dd>
              </div>
              <div>
                <dt className="text-slate-500">DOS</dt>
                <dd className="font-semibold text-ink">{formatDOS(selectedProduct.dos)}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Reco</dt>
                <dd className="font-semibold text-ink">{selectedProduct.reorderQuantity}</dd>
              </div>
            </dl>
          </div>
        ) : null}

        <label className="block text-sm font-medium text-ink" htmlFor="supplierEmail">
          Email fournisseur
        </label>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <input
            id="supplierEmail"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="premium-input min-w-0 flex-1"
            placeholder="contact@fournisseur.com"
            inputMode="email"
          />
          <button
            type="submit"
            disabled={!isValid || loading}
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-blue-400 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 disabled:cursor-not-allowed disabled:from-slate-300 disabled:to-slate-300 disabled:shadow-none"
          >
            <Mail size={16} aria-hidden="true" />
            {loading ? 'Envoi...' : 'Envoyer'}
          </button>
        </div>
        {email && !isValid ? <p className="mt-2 text-sm text-critical">Email invalide.</p> : null}
      </form>
    </>
  );
}
