import MetricCard from "../cards/MetricCard";

interface MetricsRowProps {
  exercisesDone: number;
  avgSession: number;
  bestSubjectScore: number;
  bestSubject: string;
  activeDays: number;
}

const styles: Record<string, React.CSSProperties> = {
  metricsRow: {
    display: "grid",
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
    gap: 10,
    marginBottom: "1.5rem",
  },
};

export default function MetricsRow({ exercisesDone, avgSession, bestSubjectScore, bestSubject, activeDays }: MetricsRowProps) {
  return (
    <div style={styles.metricsRow}>
      <MetricCard
        label="Exercises done"
        value={exercisesDone}
        sub="all subjects"
      />
      <MetricCard
        label="Avg session"
        value={`${avgSession} min`}
        sub="per connection"
      />
      <MetricCard
        label="Best subject"
        value={Math.round(bestSubjectScore)}
        sub={`${bestSubject} avg`}
        accent="#2BAE82"
      />
      <MetricCard
        label="Active days"
        value={activeDays}
        sub="Jan – Mar 2026"
      />
    </div>
  );
}