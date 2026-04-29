import { useMemo } from 'react';
import { AlertTriangle, Boxes, ShieldCheck, TrendingDown } from 'lucide-react';
import EventTimeline from '../components/EventTimeline';
import KpiCard from '../components/KpiCard';
import PageHeader from '../components/PageHeader';
import ProductTable from '../components/ProductTable';
import StockCharts from '../components/StockCharts';
import WhatIfSimulator from '../components/WhatIfSimulator';
import { useProductStore } from '../store/useProductStore';
import { getRiskScore, sortByRisk } from '../utils/stockUtils';

export default function Dashboard() {
  const products = useProductStore((state) => state.products);

  const enrichedProducts = useMemo(() => sortByRisk(products), [products]);
  const kpis = useMemo(() => {
    const critical = enrichedProducts.filter((product) => product.riskLevel === 'CRITICAL').length;
    const warning = enrichedProducts.filter((product) => product.riskLevel === 'WARNING').length;
    const totalStock = enrichedProducts.reduce((sum, product) => sum + Number(product.current_stock), 0);
    const belowSafety = enrichedProducts.filter((product) => product.belowSafety).length;
    return { critical, warning, totalStock, belowSafety, riskScore: getRiskScore(products) };
  }, [enrichedProducts, products]);

  return (
    <>
      <PageHeader
        title="Pilotage des stocks"
        description="Vue decisionnelle temps reel avec priorisation des ruptures, recommandations de commande et signaux predictifs."
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <KpiCard title="Produits critiques" value={kpis.critical} helper="DOS inferieur au lead time" icon={AlertTriangle} tone="critical" />
        <KpiCard title="Produits en risque" value={kpis.warning} helper="Fenetre de securite courte" icon={TrendingDown} tone="warning" />
        <KpiCard title="Stock total" value={kpis.totalStock} helper="Unites disponibles" icon={Boxes} />
        <KpiCard title="Sous safety" value={kpis.belowSafety} helper="Besoin d'action rapide" icon={ShieldCheck} tone="critical" />
        <KpiCard title="Score risque" value={`${kpis.riskScore}/100`} helper="Agrege portefeuille" icon={ShieldCheck} tone="warning" />
      </section>

      <div className="mt-6">
        <StockCharts products={enrichedProducts} />
      </div>

      <section className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ink">Priorites operationnelles</h2>
        </div>
        <ProductTable products={enrichedProducts.slice(0, 5)} />
      </section>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <WhatIfSimulator product={enrichedProducts[0]} />
        <EventTimeline products={enrichedProducts} />
      </div>
    </>
  );
}
