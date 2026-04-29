export default function EventTimeline({ products }) {
  const events = products.slice(0, 4).map((product, index) => ({
    id: product.product_id,
    title: product.riskLevel === 'CRITICAL' ? 'Rupture probable' : 'Inventaire mis a jour',
    meta: `${product.product_name} - J-${Math.max(1, Math.ceil(product.dos))}`,
    time: `${index + 1}h`,
  }));

  return (
    <section className="premium-card p-5">
      <h2 className="text-base font-semibold text-ink">Timeline</h2>
      <div className="mt-4 space-y-4">
        {events.map((event) => (
          <div key={event.id} className="flex gap-3">
            <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
            <div>
              <p className="text-sm font-semibold text-ink">{event.title}</p>
              <p className="text-sm text-muted">{event.meta}</p>
            </div>
            <span className="ml-auto text-xs text-muted">{event.time}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
