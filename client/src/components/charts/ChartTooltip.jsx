// small box shown when the mouse is over a chart
// recharts passes active and payload; label is the text on the x axis
function ChartTooltip({ active, payload, title, unit = 'students' }) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0];

  return (
    <div className="chart-tooltip">
      <span className="tooltip-label">{title(item.payload)}</span>
      <span className="tooltip-value">
        <i style={{ background: item.color }}></i>
        <strong>{item.value}</strong> {item.value === 1 ? unit.replace(/s$/, '') : unit}
      </span>
    </div>
  );
}

export default ChartTooltip;
