import { useMemo, useState } from 'react';
import RiskBadge from './RiskBadge';
import { enrichProduct, formatDOS } from '../utils/stockUtils';

export default function WhatIfSimulator({ product }) {
  const [demandLift, setDemandLift] = useState(20);
  const simulated = useMemo(
    () =>
      enrichProduct({
        ...product,
        average_daily_sales: Math.max(0.1, Number(product.average_daily_sales) * (1 + demandLift / 100)),
      }),
    [product, demandLift],
  );

  return (
    <section className="premium-card p-5">
      <h2 className="text-base font-semibold text-ink">Simulation what-if</h2>
      <label className="mt-4 block text-sm font-medium text-muted" htmlFor="demandLift">
        Demande +{demandLift}%
      </label>
      <input
        id="demandLift"
        type="range"
        min="0"
        max="100"
        value={demandLift}
        onChange={(event) => setDemandLift(Number(event.target.value))}
        className="mt-3 w-full accent-ink"
      />
      <div className="mt-4 flex items-center justify-between rounded-2xl bg-slate-50 p-4">
        <div>
          <p className="text-sm text-muted">{product.product_name}</p>
          <p className="text-lg font-semibold text-ink">{formatDOS(simulated.dos)}</p>
        </div>
        <RiskBadge level={simulated.riskLevel} />
      </div>
    </section>
  );
}
