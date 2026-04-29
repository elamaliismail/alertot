import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import RiskBadge from '../components/RiskBadge';
import { CATEGORIES } from '../constants/risk';
import { useProductStore } from '../store/useProductStore';
import { useToastStore } from '../store/useToastStore';
import { sendNewProduct } from '../services/webhookService';
import { enrichProduct, formatDOS } from '../utils/stockUtils';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

const initialForm = {
  product_id: '',
  product_name: '',
  category: '',
  current_stock: 0,
  safety_stock: 10,
  average_daily_sales: 1,
  lead_time_days: 3,
  last_inventory_date: new Date().toLocaleDateString('fr-FR'),
  supplier_email: '',
};

export default function AddProduct() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const upsertProduct = useProductStore((state) => state.upsertProduct);
  const products = useProductStore((state) => state.products);
  const pushToast = useToastStore((state) => state.pushToast);
  const navigate = useNavigate();

  const preview = useMemo(() => enrichProduct(form), [form]);
  const errors = useMemo(() => {
    const next = {};
    if (!form.product_id.trim()) next.product_id = 'ID requis';
    if (!form.product_name.trim()) next.product_name = 'Nom requis';
    if (!form.category) next.category = 'Catégorie requise';
    if (Number(form.average_daily_sales) <= 0) next.average_daily_sales = 'Ventes > 0';
    if (Number(form.lead_time_days) <= 0) next.lead_time_days = 'Lead time > 0';
    if (form.supplier_email.trim() && !EMAIL_REGEX.test(form.supplier_email.trim())) {
      next.supplier_email = 'Email invalide';
    }
    return next;
  }, [form]);
  const isValid = Object.keys(errors).length === 0;

  const updateField = (field, value) => setForm((state) => ({ ...state, [field]: value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!isValid) return;

    const productData = {
      ...form,
      current_stock: Number(form.current_stock),
      safety_stock: Number(form.safety_stock),
      average_daily_sales: Number(form.average_daily_sales),
      lead_time_days: Number(form.lead_time_days),
    };

    const exists = products.find((p) => p.product_id === productData.product_id);

    setLoading(true);
    try {
      await sendNewProduct(productData);
    } catch {
      // webhook non bloquant — on continue même en cas d'erreur réseau
    } finally {
      setLoading(false);
    }

    upsertProduct(productData);

    if (exists) {
      pushToast({
        title: 'Stock mis à jour',
        message: `${productData.product_name} : +${productData.current_stock} unités ajoutées au stock existant.`,
      });
    } else {
      pushToast({
        title: 'Produit ajouté',
        message: `${productData.product_name} est disponible dans le dashboard.`,
      });
    }

    navigate('/products');
  };

  return (
    <>
      <PageHeader title="Ajouter un produit" description="Formulaire avec validation instantanée et preview prédictive." />

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <form onSubmit={handleSubmit} className="premium-card p-6">
          <div>
            <h2 className="text-xl font-bold tracking-normal text-ink">Informations produit</h2>
            <p className="mt-1 text-sm text-slate-500">Tous les champs sont obligatoires.</p>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <label className="block text-sm font-medium text-ink">
              Identifiant
              <input
                value={form.product_id}
                onChange={(event) => updateField('product_id', event.target.value)}
                className="premium-input mt-1.5 w-full text-sm"
                placeholder="AUTO-013"
              />
              {errors.product_id ? <span className="mt-1 block text-xs text-critical">{errors.product_id}</span> : null}
            </label>

            <label className="block text-sm font-medium text-ink">
              Nom du produit
              <input
                value={form.product_name}
                onChange={(event) => updateField('product_name', event.target.value)}
                className="premium-input mt-1.5 w-full text-sm"
                placeholder="Filtre habitacle"
              />
              {errors.product_name ? <span className="mt-1 block text-xs text-critical">{errors.product_name}</span> : null}
            </label>

            <label className="block text-sm font-medium text-ink">
              Catégorie
              <select
                value={form.category}
                onChange={(event) => updateField('category', event.target.value)}
                className="premium-input mt-1.5 w-full text-sm"
              >
                <option value="">Sélectionnez une catégorie</option>
                {CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              {errors.category ? <span className="mt-1 block text-xs text-critical">{errors.category}</span> : null}
            </label>

            <label className="block text-sm font-medium text-ink">
              Date dernier inventaire
              <input
                type="date"
                value={form.last_inventory_date}
                onChange={(event) => updateField('last_inventory_date', event.target.value)}
                className="premium-input mt-1.5 w-full text-sm"
              />
            </label>

            <label className="block text-sm font-medium text-ink">
              Stock actuel
              <input
                type="number"
                min="0"
                value={form.current_stock}
                onChange={(event) => updateField('current_stock', event.target.value)}
                className="premium-input mt-1.5 w-full text-sm"
              />
            </label>

            <label className="block text-sm font-medium text-ink">
              Stock de sécurité
              <input
                type="number"
                min="0"
                value={form.safety_stock}
                onChange={(event) => updateField('safety_stock', event.target.value)}
                className="premium-input mt-1.5 w-full text-sm"
              />
            </label>

            <label className="block text-sm font-medium text-ink">
              Ventes moyennes / jour
              <input
                type="number"
                min="0"
                value={form.average_daily_sales}
                onChange={(event) => updateField('average_daily_sales', event.target.value)}
                className="premium-input mt-1.5 w-full text-sm"
              />
              {errors.average_daily_sales ? <span className="mt-1 block text-xs text-critical">{errors.average_daily_sales}</span> : null}
            </label>

            <label className="block text-sm font-medium text-ink">
              Délai fournisseur (jours)
              <input
                type="number"
                min="0"
                value={form.lead_time_days}
                onChange={(event) => updateField('lead_time_days', event.target.value)}
                className="premium-input mt-1.5 w-full text-sm"
              />
              {errors.lead_time_days ? <span className="mt-1 block text-xs text-critical">{errors.lead_time_days}</span> : null}
            </label>

            <label className="block text-sm font-medium text-ink md:col-span-2">
              Email fournisseur (optionnel)
              <input
                type="email"
                value={form.supplier_email}
                onChange={(event) => updateField('supplier_email', event.target.value)}
                className="premium-input mt-1.5 w-full text-sm"
                placeholder="contact@fournisseur.com"
                inputMode="email"
              />
              {errors.supplier_email ? <span className="mt-1 block text-xs text-critical">{errors.supplier_email}</span> : null}
            </label>
          </div>

          <div className="mt-6 flex justify-end gap-4">
            <button
              type="button"
              onClick={() => setForm(initialForm)}
              className="focus-ring rounded-lg px-4 py-2 text-sm font-medium text-ink hover:bg-slate-100"
            >
              Réinitialiser
            </button>
            <button
              type="submit"
              disabled={!isValid || loading}
              className="focus-ring inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-blue-400 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-blue-500/20 disabled:cursor-not-allowed disabled:from-slate-300 disabled:to-slate-300 disabled:shadow-none"
            >
              <Plus size={16} aria-hidden="true" />
              {loading ? 'Envoi...' : 'Ajouter le produit'}
            </button>
          </div>
        </form>

        <aside className="premium-card p-5 h-fit">
          <h2 className="text-base font-semibold text-ink">Preview</h2>
          <div className="mt-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted">Risque</span>
              <RiskBadge level={preview.riskLevel} />
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-sm text-muted">Rupture estimée dans</p>
              <p className="mt-1 text-2xl font-semibold text-ink">{formatDOS(preview.dos)}</p>
            </div>
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-muted">Quantité reco</dt>
                <dd className="font-semibold text-ink">{preview.reorderQuantity}</dd>
              </div>
              <div>
                <dt className="text-muted">Sous safety</dt>
                <dd className="font-semibold text-ink">{preview.belowSafety ? 'Oui' : 'Non'}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </>
  );
}
