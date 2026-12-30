import { useNavigate } from 'react-router-dom';
import { Bar, BarChart, CartesianGrid, Rectangle, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import ChartTooltip from './ChartTooltip';

const axisTick = { fill: 'var(--text-muted)', fontSize: 12 };

// each bar gets the shade of its year (sem 1-2 = year 1, sem 3-4 = year 2 ...)
const renderBar = props => (
  <Rectangle
    {...props}
    fill={`var(--year-${props.payload.year})`}
    className={props.isActive ? 'sem-bar active' : 'sem-bar'}
  />
);

// column chart: number of students in each semester
// clicking a bar opens the students list filtered by that semester
function SemesterChart({ data }) {
  const navigate = useNavigate();

  return (
    <div className="chart-fill" style={{ minHeight: 210 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 6, right: 4, bottom: 0, left: -18 }} title="Students in each semester">
          <CartesianGrid vertical={false} stroke="var(--border)" />
          <XAxis
            dataKey="semester"
            tick={axisTick}
            tickLine={false}
            axisLine={{ stroke: 'var(--border-strong)' }}
            tickMargin={8}
          />
          <YAxis allowDecimals={false} tick={axisTick} tickLine={false} axisLine={false} width={44} />
          <Tooltip
            cursor={{ fill: 'var(--surface-hover)', stroke: 'none' }}
            content={<ChartTooltip title={d => `Semester ${d.semester} (year ${d.year})`} hint="Click to see them" />}
          />
          <Bar
            dataKey="count"
            maxBarSize={24}
            radius={[4, 4, 0, 0]}
            shape={renderBar}
            activeBar={renderBar}
            onClick={bar => navigate(`/students?semester=${bar.payload.semester}`)}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SemesterChart;
