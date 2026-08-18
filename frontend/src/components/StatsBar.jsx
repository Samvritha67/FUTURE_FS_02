export default function StatsBar({ stats }) {
  if (!stats) return null;

  const cards = [
    { label: "Total leads", value: stats.total, tone: "neutral" },
    { label: "New", value: stats.new, tone: "new" },
    { label: "Contacted", value: stats.contacted, tone: "contacted" },
    { label: "Converted", value: stats.converted, tone: "converted" },
    { label: "Conversion rate", value: `${stats.conversionRate}%`, tone: "rate" },
  ];

  return (
    <div className="stats-bar">
      {cards.map((c) => (
        <div key={c.label} className={`stat-card tone-${c.tone}`}>
          <span className="stat-value">{c.value}</span>
          <span className="stat-label">{c.label}</span>
        </div>
      ))}
    </div>
  );
}
