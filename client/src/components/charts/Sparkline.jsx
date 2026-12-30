import { Area, AreaChart, ResponsiveContainer } from 'recharts';

// tiny line without axes, used inside the total students card
function Sparkline({ data, dataKey }) {
  const last = data.length - 1;

  return (
    <ResponsiveContainer width="100%" height={46}>
      <AreaChart data={data} margin={{ top: 6, right: 6, bottom: 4, left: 6 }}>
        <Area
          type="monotone"
          dataKey={dataKey}
          stroke="rgba(255, 255, 255, 0.9)"
          strokeWidth={2}
          fill="rgba(255, 255, 255, 0.12)"
          isAnimationActive={false}
          dot={({ cx, cy, index }) =>
            index === last ? (
              <circle key="last" cx={cx} cy={cy} r={4} fill="#fff" stroke="var(--hero-2)" strokeWidth={2} />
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
