import { Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import CommandButton from './CommandButton';
import QuickAnalysis from './QuickAnalysis';
import RiskBadge from './RiskBadge';
import { formatDOS } from '../utils/stockUtils';

export default function ProductTable({ products, onSort, sortKey, rowIconSrc }) {
  const headers = [
    ['product_name', 'Produit'],
    ['category', 'Categorie'],
    ['current_stock', 'Stock'],
    ['dos', 'DOS'],
    ['riskLevel', 'Risque'],
    ['reorderQuantity', 'Reco'],
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="premium-card overflow-hidden"
    >
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              {headers.map(([key, label]) => (
                <th key={key} className="px-4 py-3 font-semibold">
                  <button type="button" onClick={() => onSort?.(key)} className="focus-ring rounded-sm">
                    {label}
                    {sortKey === key ? ' ↑' : ''}
                  </button>
                </th>
              ))}
              <th className="px-4 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <motion.tbody
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.045 } } }}
            className="divide-y divide-slate-100"
          >
            {products.map((product) => (
              <motion.tr
                key={product.product_id}
                variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}
                className="transition hover:bg-blue-50/60"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    {rowIconSrc ? (
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-red-50">
                        <img src={rowIconSrc} alt="" className="h-full w-full object-cover" />
                      </span>
                    ) : null}
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-ink">{product.product_name}</p>
                      <p className="text-xs text-slate-500">{product.product_id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-slate-600">{product.category}</td>
                <td className="px-4 py-3 font-semibold text-ink">{product.current_stock}</td>
                <td className="px-4 py-3 text-slate-600">{formatDOS(product.dos)}</td>
                <td className="px-4 py-3">
                  <RiskBadge level={product.riskLevel} />
                </td>
                <td className="px-4 py-3 font-semibold text-ink">{product.reorderQuantity}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className="focus-ring rounded-xl border border-slate-200 bg-white p-2 text-slate-500 shadow-sm hover:bg-slate-50 hover:text-ink"
                      aria-label="Voir"
                    >
                      <Eye size={16} />
                    </button>
                    <QuickAnalysis product={product} />
                    <CommandButton product={product} compact />
                  </div>
                </td>
              </motion.tr>
            ))}
          </motion.tbody>
        </table>
      </div>
      {!products.length ? <p className="p-6 text-center text-sm text-slate-500">Aucun produit trouve.</p> : null}
    </motion.div>
  );
}
