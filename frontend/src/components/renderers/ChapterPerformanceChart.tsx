import ScoreBar from "./ScoreBar";

interface ChapterPerformanceChartProps {
  data: { label: string; score: number }[];
  chapterColors: Record<string, string>;
}

export default function ChapterPerformanceChart({ data, chapterColors }: ChapterPerformanceChartProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 4 }}>
      {data.map((c) => (
        <ScoreBar
          key={c.label}
          label={c.label}
          score={c.score}
          color={chapterColors[c.label] ?? "#999"}
        />
      ))}
    </div>
  );
}