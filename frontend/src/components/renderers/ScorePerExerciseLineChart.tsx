import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import CustomTooltip from "./CustomTooltip";

interface ScorePerExerciseLineChartProps {
  data: { name: string; score: number; subject: string }[];
  subjectColors: Record<string, string>;
}

export default function ScorePerExerciseLineChart({ data, subjectColors }: ScorePerExerciseLineChartProps) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" vertical={false} />
        <XAxis dataKey="name" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Line
          type="monotone"
          dataKey="score"
          stroke="#7C6FCD"
          strokeWidth={2.5}
          dot={(props) => {
            const { cx, cy, payload } = props;
            const color = subjectColors[payload.subject] ?? "#7C6FCD";
            return (
              <circle key={`dot-${cx}-${cy}`} cx={cx} cy={cy} r={5} fill={color} stroke="#fff" strokeWidth={2} />
            );
          }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}