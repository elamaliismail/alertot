import PageHeader from '../components/PageHeader';
import ProductTable from '../components/ProductTable';
import { useProductStore } from '../store/useProductStore';
import { sortByRisk } from '../utils/stockUtils';

export default function Alerts() {
  const products = useProductStore((state) => state.products);
  const criticalProducts = sortByRisk(products).filter((product) => product.riskLevel === 'CRITICAL');

  return (
    <>
      <PageHeader title="Alertes critiques" description="Produits dont le DOS est inferieur au delai d'approvisionnement." />
      <ProductTable products={criticalProducts} rowIconSrc="/alert-row-icon.png" />
    </>
  );
}
