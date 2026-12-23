import { redirect } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { loadAllChapters } from '@/lib/content/chapters';
import { CORE_LEVELS, LEVEL_META } from '@/lib/content/levels';

export default async function LearnPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect('/login?next=/learn');

  const chapters = await loadAllChapters();

  const [bookmarksResult, completionsResult] = await Promise.all([
    supabase.from('user_bookmarks').select('chapter_slug').eq('user_id', user.id),
    supabase.from('user_completions').select('chapter_slug, completed_at').eq('user_id', user.id),
  ]);

  const bookmarkedSlugs = new Set(
    (bookmarksResult.data ?? []).map((b: { chapter_slug: string }) => b.chapter_slug)
  );
  const completedSlugs = new Set(
    (completionsResult.data ?? []).map((c: { chapter_slug: string }) => c.chapter_slug)
  );

  const totalChapters = chapters.length;
  const completedCount = chapters.filter(c => completedSlugs.has(c.slug)).length;
  const progressPct = totalChapters > 0 ? Math.round((completedCount / totalChapters) * 100) : 0;

  // Per-level chapter counts
  const levelStats = CORE_LEVELS.map(level => {
    const lvlChapters = chapters.filter(c => c.level === level);
    const lvlDone = lvlChapters.filter(c => completedSlugs.has(c.slug)).length;
    return { level, total: lvlChapters.length, done: lvlDone };
  });

  // Resume: first non-completed chapter (or most recently completed if all done)
  const resumeChapter = chapters.find(c => !completedSlugs.has(c.slug));

  // Bookmarked chapters
  const bookmarkedChapters = chapters.filter(c => bookmarkedSlugs.has(c.slug));

  // Completed chapters (most recent first by position in list, max shown = all)
  const completedChapters = chapters.filter(c => completedSlugs.has(c.slug));

  // Display name: prefer user metadata name, fall back to email prefix
  const displayName = (user.user_metadata?.full_name as string | undefined)
    ?? (user.email?.split('@')[0] ?? 'คุณ');

  return (
    <div className="pt-10 pb-20 px-6 max-w-[720px] mx-auto">

      {/* Greeting Header */}
      <header className="mb-10">
        <h1 className="text-[32px] leading-[1.2] font-bold text-fg mb-4">
          สวัสดี, {displayName} 👋
        </h1>
        <div className="flex flex-col gap-2">
          <p className="text-[16px] leading-[1.6] text-fg-2">
            อ่านไปแล้ว {completedCount} บท จาก {totalChapters} บท
          </p>
          <div className="w-full h-1.5 bg-sunk rounded-full overflow-hidden">
            <div
              className="h-full bg-accent rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </header>

      {/* Curriculum Progress Strip */}
      <section className="mb-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {levelStats.map(({ level, total, done }) => {
            const meta = LEVEL_META[level];
            const hex = LEVEL_META[level].color;
            return (
              <Link
                key={level}
                href={`/${level}`}
                className={`p-4 bg-card rounded-[18px] flex flex-col gap-1 no-underline transition-colors hover:bg-sunk`}
              >
                <span
                  className="text-[14px] font-bold uppercase tracking-wider"
                  style={{ color: hex }}
                >
                  {meta.label_th}
                </span>
                <span className="text-[16px] leading-[1.6] font-semibold text-fg">
                  {done}/{total} บท
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* อ่านต่อ (Resume) Section */}
      {resumeChapter && (
        <section className="mb-12">
          <h2 className="text-[28px] leading-[1.3] font-semibold text-fg mb-6">
            อ่านต่อ
          </h2>
          <div className="bg-card p-8 rounded-[18px]">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
              <div className="flex flex-col gap-3">
                <span
                  className="inline-flex items-center px-3 py-1 text-[14px] font-bold rounded-full w-fit"
                  style={{
                    background: LEVEL_META[resumeChapter.level].color,
                    color: 'var(--ink)',
                  }}
                >
                  {LEVEL_META[resumeChapter.level].label_th}
                </span>
                <h3 className="text-[28px] leading-[1.3] font-semibold text-fg">
                  {resumeChapter.title}
                </h3>
                {resumeChapter.tldr && (
                  <p className="text-[16px] leading-[1.6] text-fg-2 max-w-md">
                    {resumeChapter.tldr}
                  </p>
                )}
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <Link
                href={`/${resumeChapter.level}/${resumeChapter.slug}`}
                className="bg-accent text-on-accent text-[14px] font-bold px-8 py-3 rounded-full hover:bg-accent-hover transition-all flex items-center gap-2 no-underline"
              >
                อ่านต่อ <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ที่คั่นไว้ (Bookmarks) Section */}
      {bookmarkedChapters.length > 0 && (
        <section className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-[28px] leading-[1.3] font-semibold text-fg">
              ที่คั่นไว้
            </h2>
            <Link
              href="/curriculum"
              className="text-accent text-[14px] font-bold hover:underline no-underline"
            >
              ดูทั้งหมด
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {bookmarkedChapters.map(c => {
              const hex = LEVEL_META[c.level].color;
              return (
                <Link
                  key={c.slug}
                  href={`/${c.level}/${c.slug}`}
                  className="group relative bg-card p-6 rounded-[18px] hover:border-accent transition-colors no-underline block"
                >
                  <div className="flex flex-col gap-3">
                    <span
                      className="inline-flex items-center px-3 py-1 text-[14px] font-bold rounded-full w-fit"
                      style={{ background: hex, color: 'var(--ink)' }}
                    >
                      {LEVEL_META[c.level].label_th}
                    </span>
                    <h3 className="text-[16px] leading-[1.6] font-bold text-fg">
                      {c.title}
                    </h3>
                    {c.tldr && (
                      <p className="text-[14px] font-medium text-fg-3">
                        {c.tldr}
                      </p>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* อ่านจบแล้ว (Completed) Section */}
      {completedChapters.length > 0 && (
        <section>
          <h2 className="text-[28px] leading-[1.3] font-semibold text-fg mb-6">
            อ่านจบแล้ว
          </h2>
          <div className="bg-card rounded-[18px] overflow-hidden divide-y divide-line">
            {completedChapters.map(c => (
              <Link
                key={c.slug}
                href={`/${c.level}/${c.slug}`}
                className="p-5 flex justify-between items-center group hover:bg-sunk transition-colors no-underline"
              >
                <div className="flex items-center gap-4">
                  <CheckCircle2 size={20} className="shrink-0 text-accent" aria-hidden />
                  <div>
                    <p className="text-[16px] leading-[1.6] font-medium text-fg">
                      {c.title}
                    </p>
                    <p className="text-[14px] font-medium text-fg-3">
                      {LEVEL_META[c.level].label_th}
                    </p>
                  </div>
                </div>
                <ChevronRight size={20} className="shrink-0 text-fg-3" aria-hidden />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Empty state when no activity yet */}
      {completedChapters.length === 0 && bookmarkedChapters.length === 0 && !resumeChapter && (
        <section className="text-center py-16">
          <p className="text-[16px] leading-[1.6] text-fg-3">
            ยังไม่มีกิจกรรม — เริ่มต้นอ่านบทแรกได้เลย
          </p>
          <Link
            href="/curriculum"
            className="inline-block mt-6 bg-accent text-on-accent text-[14px] font-bold px-8 py-3 rounded-full hover:bg-accent-hover transition-all no-underline"
          >
            ดูหลักสูตร
          </Link>
        </section>
      )}

    </div>
  );
}
