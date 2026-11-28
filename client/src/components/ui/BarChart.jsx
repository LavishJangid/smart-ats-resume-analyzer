export function BarChart({ items = [] }) {
  const max = Math.max(1, ...items.map((i) => i.value));
  return (
    <div role="list">
      {items.map((item) => (
        <div key={item.label} role="listitem">
          <span>{item.label}</span>
          <div style={{ width: `${Math.round((item.value / max) * 100)}%` }} />
          <span>{item.value}</span>
        </div>
      ))}
    </div>
  );
}

export default BarChart;
