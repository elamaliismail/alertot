import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import ProductTable from '../components/ProductTable';
import { CATEGORIES } from '../constants/risk';
import { useDebounce } from '../hooks/useDebounce';
import { useProductStore } from '../store/useProductStore';
import { sortByRisk } from '../utils/stockUtils';

export default function Products() {
  const products = useProductStore((state) => state.products);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [sortKey, setSortKey] = useState('riskPriority');
  const debouncedQuery = useDebounce(query);

  const filteredProducts = useMemo(() => {
    const normalized = debouncedQuery.trim().toLowerCase();
    return sortByRisk(products)
      .filter((product) => (category === 'all' ? true : product.category === category))
      .filter((product) =>
        [product.product_name, product.product_id, product.category].join(' ').toLowerCase().includes(normalized),
      )
      .sort((a, b) => {
        const left = a[sortKey];
        const right = b[sortKey];
        if (typeof left === 'number' && typeof right === 'number') return left - right;
        return String(left).localeCompare(String(right));
      });
  }, [products, category, debouncedQuery, sortKey]);

  return (
    <>
      <PageHeader
        title="Produits"
        description="Recherche, filtres, tri et analyse rapide sur le catalogue automobile_inventory."
        action={
          <Link
            to="/products/new"
            className="focus-ring inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-blue-400 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/20"
          >
            <Plus size={16} aria-hidden="true" />
            Ajouter
          </Link>
        }
      />

      <section className="premium-card mb-4 grid gap-3 p-4 md:grid-cols-[1fr_220px]">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="premium-input"
          placeholder="Rechercher par nom, ID ou categorie"
        />
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="premium-input"
        >
          <option value="all">Toutes categories</option>
          {CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </section>

      <ProductTable products={filteredProducts} onSort={setSortKey} sortKey={sortKey} />
    </>
  );
}
