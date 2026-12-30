// small box shown when the mouse is over a chart
// recharts passes active and payload, title() makes the heading from the data point
function ChartTooltip({ active, payload, title, hint, unit = 'students' }) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0];

  return (
    <div className="chart-tooltip">
      <span className="tooltip-label">{title(item.payload)}</span>
      <span className="tooltip-value">
        <i style={{ background: item.color }}></i>
        <strong>{item.value}</strong> {item.value === 1 ? unit.replace(/s$/, '') : unit}
      </span>
      {hint && <span className="tooltip-hint">{hint}</span>}
    </div>
  );
}

export default ChartTooltip;
