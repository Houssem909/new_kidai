interface CustomTooltipProps {
  active?: boolean;
  payload?: { value: number; name?: string }[];
  label?: string;
}

const styles: Record<string, React.CSSProperties> = {
  tooltip: {
    background: "#1A1A1A",
    border: "none",
    borderRadius: 8,
    padding: "8px 12px",
    fontSize: 12,
    fontFamily: "'DM Sans', sans-serif",
  },
  tooltipLabel: {
    color: "#aaa",
    marginBottom: 2,
    fontSize: 11,
  },
  tooltipValue: {
    color: "#fff",
    fontWeight: 500,
  },
};

export default function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div style={styles.tooltip}>
      {label && <p style={styles.tooltipLabel}>{label}</p>}
      {payload.map((p, i) => (
        <p key={i} style={styles.tooltipValue}>
          {p.name ? `${p.name}: ` : ""}{Math.round(p.value)}
        </p>
      ))}
    </div>
  );
}