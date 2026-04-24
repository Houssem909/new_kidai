interface ScoreBarProps {
  label: string;
  score: number;
  color: string;
}

const styles: Record<string, React.CSSProperties> = {
  scoreBarRow: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  scoreBarLabel: {
    fontSize: 12,
    color: "#666",
    minWidth: 155,
    flexShrink: 0,
    fontFamily: "'DM Sans', sans-serif",
  },
  scoreBarTrack: {
    flex: 1,
    background: "#F0EDE8",
    borderRadius: 100,
    height: 7,
    overflow: "hidden",
  },
  scoreBarFill: {
    height: "100%",
    borderRadius: 100,
    transition: "width 0.6s ease",
  },
  scoreBarValue: {
    fontSize: 12,
    fontWeight: 500,
    color: "#1A1A1A",
    minWidth: 32,
    textAlign: "right" as const,
    fontFamily: "'DM Sans', sans-serif",
  },
};

export default function ScoreBar({ label, score, color }: ScoreBarProps) {
  return (
    <div style={styles.scoreBarRow}>
      <span style={styles.scoreBarLabel}>{label}</span>
      <div style={styles.scoreBarTrack}>
        <div
          style={{
            ...styles.scoreBarFill,
            width: `${score}%`,
            backgroundColor: color,
          }}
        />
      </div>
      <span style={styles.scoreBarValue}>{Math.round(score)}</span>
    </div>
  );
}