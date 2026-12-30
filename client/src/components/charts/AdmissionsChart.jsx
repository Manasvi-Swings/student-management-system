import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import ChartTooltip from './ChartTooltip';

const axisTick = { fill: 'var(--text-muted)', fontSize: 12 };

// area chart: how many students were added in each of the last 6 months
function AdmissionsChart({ data }) {
  const last = data.length - 1;

  // only the latest month gets a dot
  const renderDot = ({ cx, cy, index }) =>
    index === last ? (
      <circle key="last" cx={cx} cy={cy} r={4.5} fill="var(--primary)" stroke="var(--surface)" strokeWidth={2} />
    ) : (
      <g key={index}></g>
    );

  return (
    <div className="chart-fill" style={{ minHeight: 250 }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 12, bottom: 0, left: -18 }} title="Students added per month">
          <defs>
            <linearGradient id="admissions-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.18} />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity={0.01} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="var(--border)" />
          <XAxis
            dataKey="month"
            tick={axisTick}
            tickLine={false}
            axisLine={{ stroke: 'var(--border-strong)' }}
            tickMargin={8}
          />
          <YAxis allowDecimals={false} tick={axisTick} tickLine={false} axisLine={false} width={44} />
          <Tooltip
            cursor={{ stroke: 'var(--border-strong)', strokeWidth: 1 }}
            content={<ChartTooltip title={d => `${d.month} ${d.year}`} />}
          />
          <Area
            type="monotone"
            dataKey="count"
            stroke="var(--primary)"
            strokeWidth={2}
            fill="url(#admissions-fill)"
            dot={renderDot}
            activeDot={{ r: 5, fill: 'var(--primary)', stroke: 'var(--surface)', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default AdmissionsChart;
