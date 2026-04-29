import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { stockTrend } from '../utils/mockData';

export default function StockCharts({ products }) {
  const stockByCategory = Object.values(
    products.reduce((acc, product) => {
      acc[product.category] ??= { category: product.category, stock: 0, consumption: 0 };
      acc[product.category].stock += Number(product.current_stock);
      acc[product.category].consumption += Number(product.average_daily_sales);
      return acc;
    }, {}),
  );

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <section className="premium-card p-5">
        <h2 className="text-base font-semibold text-ink">Consommation vs stock</h2>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stockByCategory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="category" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: 14, border: '1px solid #e2e8f0', boxShadow: '0 12px 36px rgba(15,23,42,.12)' }} />
              <Bar dataKey="stock" fill="#0f172a" radius={[4, 4, 0, 0]} />
              <Bar dataKey="consumption" fill="#f97316" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="premium-card p-5">
        <h2 className="text-base font-semibold text-ink">Tendance stock</h2>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={stockTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: 14, border: '1px solid #e2e8f0', boxShadow: '0 12px 36px rgba(15,23,42,.12)' }} />
              <Area type="monotone" dataKey="stock" stroke="#0f172a" fill="#cbd5e1" />
              <Area type="monotone" dataKey="consumption" stroke="#dc2626" fill="#fecaca" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
