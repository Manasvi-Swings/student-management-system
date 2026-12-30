import { useState } from 'react';
import { ChartColumn, Table2 } from 'lucide-react';

// card for a chart, with a button to see the same numbers as a table
function ChartCard({ title, subtitle, table, action, className = '', children }) {
  const [showTable, setShowTable] = useState(false);

  return (
    <section className={`card chart-card ${className}`}>
      <div className="chart-head">
        <div>
          <h3>{title}</h3>
          {subtitle && <p>{subtitle}</p>}
        </div>

        {table && (
          <div className="view-toggle" role="group" aria-label={`Show ${title.toLowerCase()} as`}>
            <button
              type="button"
              aria-label="Chart"
              aria-pressed={!showTable}
              title="Chart"
              onClick={() => setShowTable(false)}
            >
              <ChartColumn size={15} />
            </button>
            <button
              type="button"
              aria-label="Table"
              aria-pressed={showTable}
              title="Table"
              onClick={() => setShowTable(true)}
            >
              <Table2 size={15} />
            </button>
          </div>
        )}
        {action}
      </div>

      {showTable ? (
        <div className="chart-table-wrap">
          <table className="chart-table">
            <thead>
              <tr>
                {table.columns.map(col => <th key={col}>{col}</th>)}
              </tr>
            </thead>
            <tbody>
              {table.rows.map(row => (
                <tr key={row[0]}>
                  {row.map((cell, i) => <td key={i}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        children
      )}
    </section>
  );
}

export default ChartCard;
