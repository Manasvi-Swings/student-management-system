import { Link } from 'react-router-dom';

// list of names with a bar for each, biggest first
// items: [{ name, count, color?, to? }]
// color adds a small dot next to the name, to turns the row into a link
function RankedBars({ items, total }) {
  const max = Math.max(...items.map(item => item.count), 1);

  return (
    <ul className="rank-list">
      {items.map(item => {
        const Row = item.to ? Link : 'div';
        return (
          <li key={item.name}>
            <Row className="rank-row" {...(item.to ? { to: item.to } : {})}>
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
            </Row>
          </li>
        );
      })}
    </ul>
  );
}

export default RankedBars;
