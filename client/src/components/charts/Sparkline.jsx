import { Area, AreaChart, ResponsiveContainer } from 'recharts';

// tiny line without axes, used next to the total number of students
function Sparkline({ data, dataKey }) {
  const last = data.length - 1;

  return (
    <ResponsiveContainer width="100%" height={46}>
      <AreaChart data={data} margin={{ top: 6, right: 6, bottom: 4, left: 6 }}>
        <Area
          type="monotone"
          dataKey={dataKey}
          stroke="var(--ink)"
          strokeWidth={2}
          fill="var(--ink-soft)"
          isAnimationActive={false}
          dot={({ cx, cy, index }) =>
            index === last ? (
              <circle key="last" cx={cx} cy={cy} r={4} fill="var(--ink)" stroke="var(--surface)" strokeWidth={2} />
            ) : (
              <g key={index}></g>
            )
          }
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export default Sparkline;
