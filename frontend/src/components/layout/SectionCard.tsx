interface SectionCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  children: React.ReactNode;
}


const styles: Record<string, React.CSSProperties> = {
  sectionCard: {
    background: "var(--glass-surface, #ffffff)",
    border: "1px solid var(--glass-border, rgba(0,0,0,0.08))",
    borderRadius: 14,
    padding: "1.25rem",
    boxShadow: "var(--shadow-sm)",
    backdropFilter: "blur(22px)",
  },
  cardTitle: {
    fontSize: 10,
    fontWeight: 500,
    color: "var(--text-soft, #aaa)",
    textTransform: "uppercase",
    letterSpacing: "0.07em",
    marginBottom: "1rem",
    fontFamily: "'DM Sans', sans-serif",
  },
};

export default function SectionCard({
  title,
  children,
  style,
  className,
  ...rest
}: SectionCardProps) {
  const classNames = ['section-card', className].filter(Boolean).join(' ');

  return (
    <div
      {...rest}
      className={classNames}
      style={{ ...styles.sectionCard, ...style }}
    >
      <p className="section-card-title">{title}</p>
      {children}
    </div>
  );
}
