export function TrendChart({ points = [], width = 520, height = 180 }) {
  if (!points.length) return <p>No trend data</p>;
  const pad = 20;
  const coords = points.map((pt, idx) => {
    const x =
      points.length === 1
        ? width / 2
        : pad + (idx / (points.length - 1)) * (width - pad * 2);
    const y = height - pad - (Math.min(100, Math.max(0, pt.value)) / 100) * (height - pad * 2);
    return { x, y, ...pt };
  });
  const polyline = coords.map((c) => `${c.x},${c.y}`).join(' ');

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
      <polyline fill="none" stroke="currentColor" strokeWidth="2.5" points={polyline} />
      {coords.map((c, idx) => (
        <circle key={idx} cx={c.x} cy={c.y} r="4" fill="currentColor" />
      ))}
    </svg>
  );
}

export default TrendChart;
