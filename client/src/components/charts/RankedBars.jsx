// list of names with a bar for each, biggest first
// items: [{ name, count, color? }] - color only adds a small dot next to the name
function RankedBars({ items, total }) {
  const max = Math.max(...items.map(item => item.count), 1);

  return (
    <ul className="rank-list">
      {items.map(item => (
        <li key={item.name}>
          <span className="rank-name">
            {item.color && <i style={{ background: item.color }}></i>}
            {item.name}
          </span>
          <span className="rank-value">
            {item.count}
            {total > 0 && <small>{Math.round((item.count / total) * 100)}%</small>}
          </span>
          <span className="rank-bar" aria-hidden="true">
            <span style={{ width: `${(item.count / max) * 100}%` }}></span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export default RankedBars;
