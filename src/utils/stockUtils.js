import { RISK_LEVELS } from '../constants/risk';

const toNumber = (value) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

export function calculateDOS(product) {
  const sales = toNumber(product.average_daily_sales);
  if (sales <= 0) return Number.POSITIVE_INFINITY;
  return toNumber(product.current_stock) / sales;
}

export function getRiskLevel(product) {
  const dos = calculateDOS(product);
  const leadTime = toNumber(product.lead_time_days);

  if (dos < leadTime) return 'CRITICAL';
  if (dos < leadTime + 2) return 'WARNING';
  return 'SAFE';
}

export function getReorderQuantity(product) {
  const leadTimeDemand = toNumber(product.average_daily_sales) * toNumber(product.lead_time_days);
  const targetStock = leadTimeDemand + toNumber(product.safety_stock);
  return Math.max(0, Math.ceil(targetStock - toNumber(product.current_stock)));
}

export function enrichProduct(product) {
  const dos = calculateDOS(product);
  const riskLevel = getRiskLevel(product);
  return {
    ...product,
    dos,
    riskLevel,
    riskPriority: RISK_LEVELS[riskLevel].priority,
    reorderQuantity: getReorderQuantity(product),
    belowSafety: toNumber(product.current_stock) < toNumber(product.safety_stock),
  };
}

export function sortByRisk(products) {
  return [...products].map(enrichProduct).sort((a, b) => {
    if (a.riskPriority !== b.riskPriority) return a.riskPriority - b.riskPriority;
    return a.dos - b.dos;
  });
}

export function formatDOS(value) {
  if (!Number.isFinite(value)) return 'N/A';
  return `${value.toFixed(1)} j`;
}

export function getRiskScore(products) {
  if (!products.length) return 0;
  const weighted = products.reduce((sum, product) => {
    const risk = getRiskLevel(product);
    if (risk === 'CRITICAL') return sum + 100;
    if (risk === 'WARNING') return sum + 55;
    return sum + 10;
  }, 0);
  return Math.round(weighted / products.length);
}
