import Link from 'next/link';
import type { Chapter } from '@/lib/content/chapters';
import { LEVELS, LEVEL_META, levelsInGroup } from '@/lib/content/levels';

const STATUS_COLOR: Record<string, string> = {
  stub:     '#A79C80',
  drafting: 'var(--poster-sun)',
  reviewed: 'var(--accent)',
  stable:   'var(--ok)',
};

export function CurriculumSpine({
  chapters,
  currentSlug,
  variant = 'sidebar',
}: {
  chapters: Chapter[];
  currentSlug?: string;
  variant?: 'sidebar' | 'mobile';
}) {
  // Show only the levels in the same group as the current chapter (core sections by default).
  const current = chapters.find(c => c.slug === currentSlug);
  const visibleLevels = current ? levelsInGroup(current.level) : LEVELS.filter(l => LEVEL_META[l].group === 'core');

  const isMobile = variant === 'mobile';

  return (
    <aside
      style={isMobile ? {
        padding: "16px 12px 24px",
      } : {
        width: 256,
        padding: "32px 18px 64px 4px",
        borderRight: "1px solid var(--line)",
        background: "var(--bg-page)",
        overflowY: "auto",
        height: "calc(100vh - 72px)",
        position: "sticky",
        top: 72,
      }}
    >
      {!isMobile && (
        <div style={{ marginBottom: 28 }}>
          <h3 style={{
            margin: 0,
            fontFamily: "var(--font-display)",
            fontSize: 18,
            fontWeight: 700,
            color: "var(--accent)",
          }}>บทเรียน</h3>
          <p style={{
            margin: "2px 0 0",
            fontFamily: "var(--font-latin)",
            fontSize: 12,
            color: "var(--fg-3)",
          }}>AI ภาษาคน</p>
        </div>
      )}
      {visibleLevels.map(level => {
        const m = LEVEL_META[level];
        const items = chapters.filter(c => c.level === level);
        return (
          <div key={level} style={{ marginBottom: 22 }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "0 10px 8px",
            }}>
              <span style={{
                width: 18,
                height: 18,
                borderRadius: 4,
                background: m.color,
                color: "var(--ink)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-mono)",
                fontSize: 10.5,
                fontWeight: 600,
              }}>{m.order}</span>
              <span style={{
                fontFamily: "var(--font-latin)",
                fontSize: 11.5,
                fontWeight: 600,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                color: "var(--fg-2)",
              }}>{m.label_th}</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {items.map(c => {
                const on = currentSlug === c.slug;
                return (
                  <Link
                    key={c.slug}
                    href={`/${level}/${c.slug}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      padding: isMobile ? "10px 12px 10px 14px" : "5px 10px 5px 12px",
                      minHeight: isMobile ? 44 : undefined,
                      borderRadius: 6,
                      borderLeft: on ? `2px solid ${m.color}` : "2px solid transparent",
                      marginLeft: -2,
                      background: on ? "var(--bg-sunk)" : "transparent",
                      color: on ? "var(--fg-1)" : "var(--fg-2)",
                      fontFamily: "var(--font-thai)",
                      fontSize: 13.5,
                      fontWeight: on ? 500 : 400,
                      textDecoration: "none",
                      cursor: "pointer",
                      transition: "background 140ms",
                    }}
                  >
                    <span style={{ flex: 1 }}>{c.title}</span>
                    <span
                      style={{
                        width: 5,
                        height: 5,
                        borderRadius: "50%",
                        background: STATUS_COLOR[c.status] ?? STATUS_COLOR.stub,
                        opacity: 0.7,
                        flexShrink: 0,
                      }}
                      title={c.status}
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        );
      })}
    </aside>
  );
}
