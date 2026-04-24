interface ActivityCalendarProps {
  activeDays: string[];
}

const styles: Record<string, React.CSSProperties> = {
  calMonthLabel: {
    fontSize: 10,
    color: "#bbb",
    minWidth: 32,
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 500,
    letterSpacing: "0.04em",
  },
};

export default function ActivityCalendar({ activeDays }: ActivityCalendarProps) {
  const activeDates = new Set(
    activeDays.map((d) => new Date(d).toISOString().slice(0, 10))
  );

  const groups: Record<string, number[]> = {};
  activeDays.forEach((d) => {
    const dt = new Date(d);
    const key = dt.toLocaleString("en", { month: "short", year: "2-digit" });
    if (!groups[key]) groups[key] = [];
    groups[key].push(dt.getDate());
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {Object.entries(groups).map(([month, days]) => (
        <div key={month} style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={styles.calMonthLabel}>{month}</span>
          <div style={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
            {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
              <div
                key={day}
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 2,
                  backgroundColor: days.includes(day) ? "#2BAE82" : "var(--color-background-secondary, #f4f4f0)",
                }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}