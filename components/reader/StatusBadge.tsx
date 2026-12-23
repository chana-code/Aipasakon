const STATUS_COLOR: Record<string, string> = {
  stub:     '#A79C80',
  drafting: 'var(--poster-sun)',
  reviewed: 'var(--accent)',
  stable:   'var(--ok)',
};

export function StatusBadge({ status }: { status: 'stub' | 'drafting' | 'reviewed' | 'stable' }) {
  return (
    <span style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      padding: "3px 10px 3px 8px",
      borderRadius: 999,
      background: "var(--bg-card)",
      border: "1px solid var(--line-2)",
      fontFamily: "var(--font-latin)",
      fontSize: 11.5,
      fontWeight: 500,
      color: "var(--fg-2)",
      letterSpacing: "0.01em",
      lineHeight: 1.4,
    }}>
      <span style={{
        width: 7,
        height: 7,
        borderRadius: "50%",
        background: STATUS_COLOR[status] ?? STATUS_COLOR.stub,
        flexShrink: 0,
      }} />
      {status}
    </span>
  );
}
