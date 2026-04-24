import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import CustomTooltip from "./CustomTooltip";

interface ScoreEvolutionLineChartProps {
  data: { name: string; score: number; subject: string }[];
  subjectColors: Record<string, string>;
}

const styles: Record<string, React.CSSProperties> = {
  legend: {
    display: "flex",
    flexWrap: "wrap" as const,
    gap: 14,
    marginTop: 12,
  },
  legendItem: {
    display: "flex",
    alignItems: "center",
    gap: 5,
    fontSize: 12,
    color: "#888",
    fontFamily: "'DM Sans', sans-serif",
  },
  legendDot: {
    width: 9,
    height: 9,
    borderRadius: 2,
    display: "inline-block",
    flexShrink: 0,
  },
};

export default function ScoreEvolutionLineChart({ data, subjectColors }: ScoreEvolutionLineChartProps) {
  return (
    <>
      <ResponsiveContainer width="100%" height={180}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis domain={[40, 100]} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="score"
            stroke="#7C6FCD"
            strokeWidth={2.5}
            strokeDasharray="0"
            dot={(props) => {
              const { cx, cy, payload } = props;
              const color = subjectColors[payload.subject] ?? "#7C6FCD";
              return <circle key={`ev-${cx}-${cy}`} cx={cx} cy={cy} r={6} fill={color} stroke="#fff" strokeWidth={2} />;
            }}
          />
        </LineChart>
      </ResponsiveContainer>
      <div style={styles.legend}>
        {Object.entries(subjectColors).map(([s, c]) => (
          <span key={s} style={styles.legendItem}>
            <span style={{ ...styles.legendDot, backgroundColor: c }} />
            {s}
          </span>
        ))}
      </div>
    </>
  );
}