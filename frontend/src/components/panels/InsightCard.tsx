import { useState } from "react";

interface InsightCardProps {
  insight: {
    briefSummary: string;
    strengths: string[];
    focusAreas: string[];
    advice: string[];
    nextGoal: string;
  };
  aiAnalysis: string;
}

const styles: Record<string, React.CSSProperties> = {
  insightCard: {
    background: "#FFFFFF",
    border: "0.5px solid rgba(0,0,0,0.07)",
    borderRadius: 14,
    padding: "1.5rem",
    marginBottom: 12,
  },
  insightQuote: {
    fontFamily: "'Fraunces', serif",
    fontStyle: "italic",
    fontSize: 18,
    color: "#1A1A1A",
    lineHeight: 1.45,
    marginBottom: "1rem",
  },
  tagsRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: "1rem",
  },
  tagGreen: {
    fontSize: 12,
    fontWeight: 500,
    background: "#EAF3DE",
    color: "#3B6D11",
    padding: "4px 12px",
    borderRadius: 100,
    fontFamily: "'DM Sans', sans-serif",
  },
  tagAmber: {
    fontSize: 12,
    fontWeight: 500,
    background: "#FAEEDA",
    color: "#854F0B",
    padding: "4px 12px",
    borderRadius: 100,
    fontFamily: "'DM Sans', sans-serif",
  },
  adviceList: {
    listStyle: "none",
    display: "flex",
    flexDirection: "column",
    gap: 8,
    margin: 0,
    padding: 0,
  },
  adviceItem: {
    fontSize: 13,
    color: "#666",
    display: "flex",
    alignItems: "flex-start",
    gap: 9,
    lineHeight: 1.55,
    fontFamily: "'DM Sans', sans-serif",
  },
  adviceDot: {
    width: 5,
    height: 5,
    borderRadius: "50%",
    background: "#ccc",
    flexShrink: 0,
    marginTop: 6,
    display: "inline-block",
  },
  goalBox: {
    marginTop: "1rem",
    background: "#F7F5F0",
    borderRadius: 8,
    padding: "10px 14px",
  },
  goalLabel: {
    fontSize: 10,
    color: "#aaa",
    textTransform: "uppercase",
    letterSpacing: "0.07em",
    marginBottom: 4,
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 500,
  },
  goalText: {
    fontSize: 13,
    color: "#1A1A1A",
    fontWeight: 500,
    fontFamily: "'DM Sans', sans-serif",
  },
  analysisToggle: {
    marginTop: "1rem",
    width: "100%",
    textAlign: "left",
    background: "transparent",
    border: "0.5px solid rgba(0,0,0,0.15)",
    borderRadius: 8,
    padding: "10px 16px",
    cursor: "pointer",
    fontSize: 13,
    color: "#666",
    fontFamily: "'DM Sans', sans-serif",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  fullAnalysis: {
    marginTop: 10,
    fontSize: 13,
    color: "#666",
    lineHeight: 1.8,
    padding: 14,
    background: "#F7F5F0",
    borderRadius: 8,
    fontFamily: "'DM Sans', sans-serif",
  },
};

export default function InsightCard({ insight, aiAnalysis }: InsightCardProps) {
  const [showFullAnalysis, setShowFullAnalysis] = useState(false);

  return (
    <div
      style={{
        ...styles.insightCard,
        transition: "all 0.3s ease",
      }}
    >
      <p style={styles.insightQuote}>"{insight.briefSummary}"</p>

      <div style={styles.tagsRow}>
        {insight.strengths.map((s) => (
          <span key={s} style={styles.tagGreen}>{s}</span>
        ))}
        {insight.focusAreas.map((f) => (
          <span key={f} style={styles.tagAmber}>{f} needs work</span>
        ))}
      </div>

      <ul style={styles.adviceList}>
        {insight.advice.map((a) => (
          <li key={a} style={styles.adviceItem}>
            <span style={styles.adviceDot} />
            {a}
          </li>
        ))}
      </ul>

      <div style={styles.goalBox}>
        <p style={styles.goalLabel}>Next goal</p>
        <p style={styles.goalText}>{insight.nextGoal}</p>
      </div>

          {/* Full analysis toggle */}
      <button
        style={styles.analysisToggle}
        onClick={() => setShowFullAnalysis((v) => !v)}
      >
        <span>{showFullAnalysis ? "Hide full analysis" : "See full analysis"}</span>
        <span
          style={{
            display: "inline-block",
            transition: "transform 0.25s ease",
            transform: showFullAnalysis ? "rotate(180deg)" : "rotate(0deg)",
          }}
        >
          ▾
        </span>
      </button>

      {showFullAnalysis && (
        <div style={styles.fullAnalysis}>
          {aiAnalysis}
        </div>
      )}
    </div>
  );
}