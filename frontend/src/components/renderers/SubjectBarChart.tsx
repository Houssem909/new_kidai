import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import CustomTooltip from "./CustomTooltip";

interface SubjectBarChartProps {
  data: { subject: string; score: number; time: number }[];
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

export default function SubjectBarChart({ data, subjectColors }: SubjectBarChartProps) {
  return (
    <>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} barSize={36}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" vertical={false} />
          <XAxis dataKey="subject" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(0,0,0,0.04)" }} />
          <Bar dataKey="score" radius={[6, 6, 0, 0]}>
            {data.map((entry) => (
              <Cell key={entry.subject} fill={subjectColors[entry.subject] ?? "#999"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div style={styles.legend}>
        {data.map((s) => (
          <span key={s.subject} style={styles.legendItem}>
            <span style={{ ...styles.legendDot, backgroundColor: subjectColors[s.subject] }} />
            {s.subject}
          </span>
        ))}
      </div>
    </>
  );
}