interface MetricCardProps {
  label: string;
  value: string | number;
  sub: string;
  accent?: string;
}

const styles: Record<string, React.CSSProperties> = {
  metricCard: {
    background: "var(--glass-surface, #ffffff)",
    borderRadius: 10,
    padding: "14px 16px",
    border: "1px solid var(--glass-border, rgba(0,0,0,0.08))",
    boxShadow: "var(--shadow-sm)",
    backdropFilter: "blur(18px)",
  },
  metricLabel: {
    fontSize: 10,
    fontWeight: 500,
    color: "var(--text-soft, #aaa)",
    textTransform: "uppercase",
    letterSpacing: "0.07em",
    margin: "0 0 6px",
    fontFamily: "'DM Sans', sans-serif",
  },
  metricValue: {
    fontSize: 22,
    fontWeight: 500,
    color: "var(--text, #1A1A1A)",
    lineHeight: 1,
    margin: 0,
    fontFamily: "'DM Sans', sans-serif",
  },
  metricSub: {
    fontSize: 11,
    color: "var(--text-soft, #aaa)",
    marginTop: 4,
    fontFamily: "'DM Sans', sans-serif",
  },
};

export default function MetricCard({ label, value, sub, accent }: MetricCardProps) {
  return (
    <div style={styles.metricCard}>
      <p style={styles.metricLabel}>{label}</p>
      <p style={{ ...styles.metricValue, color: accent ?? "var(--color-text-primary, #111)" }}>
        {value}
      </p>
      <p style={styles.metricSub}>{sub}</p>
    </div>
  );
}