import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ZAxis } from "recharts";

interface TimeVsScoreScatterChartProps {
  data: { x: number; y: number; subject: string }[];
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

export default function TimeVsScoreScatterChart({ data, subjectColors }: TimeVsScoreScatterChartProps) {
  return (
    <>
      <ResponsiveContainer width="100%" height={210}>
        <ScatterChart margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
          <XAxis
            type="number"
            dataKey="x"
            name="Time (sec)"
            domain={[80, 250]}
            tick={{ fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            label={{ value: "time (sec)", position: "insideBottom", offset: -4, fontSize: 10, fill: "rgba(0,0,0,0.4)" }}
          />
          <YAxis
            type="number"
            dataKey="y"
            name="Score"
            domain={[40, 100]}
            tick={{ fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <ZAxis range={[60, 60]} />
          <Tooltip
            cursor={{ strokeDasharray: "3 3" }}
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const d = payload[0].payload;
              return (
                <div style={{
                  background: "#1A1A1A",
                  border: "none",
                  borderRadius: 8,
                  padding: "8px 12px",
                  fontSize: 12,
                  fontFamily: "'DM Sans', sans-serif",
                }}>
                  <p style={{ color: "#aaa", marginBottom: 2, fontSize: 11 }}>{d.subject}</p>
                  <p style={{ color: "#fff", fontWeight: 500 }}>Time: {d.x}s</p>
                  <p style={{ color: "#fff", fontWeight: 500 }}>Score: {d.y}</p>
                </div>
              );
            }}
          />
          <Scatter data={data} shape={(props: any) => {
            const { cx, cy, payload } = props;
            return (
              <circle
                cx={cx}
                cy={cy}
                r={8}
                fill={subjectColors[payload.subject] ?? "#999"}
                fillOpacity={0.8}
                stroke="#fff"
                strokeWidth={1.5}
              />
            );
          }} />
        </ScatterChart>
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