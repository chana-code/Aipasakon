import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { formatPostDate, loadAllPosts, type BlogPost } from '@/lib/content/blog';
import { getTopic, postLabel, postsInTopic, topicHref } from '@/lib/content/topics';
import { loadAllChapters } from '@/lib/content/chapters';
import { CORE_LEVELS } from '@/lib/content/levels';
import { loadSkills } from '@/lib/content/skills';
import { fetchStarsForRepos } from '@/lib/content/github-stars';
import { LABS } from '@/lib/lab/registry';
import { HeroCarousel } from '@/components/news/HeroCarousel';
import { PostCover } from '@/components/news/Cover';
import { LeadAndRows, ShelfCard, TileCard } from '@/components/news/PostCards';
import { SectionHead } from '@/components/news/SectionHead';
import { Shelf } from '@/components/news/Shelf';
import { TopicStrip } from '@/components/news/TopicStrip';
import { LevelPosters } from '@/components/portal/LevelPosters';
import { LabPoster } from '@/components/portal/LabPosters';
import { SkillRanking } from '@/components/portal/SkillRanking';
import { SITE } from '@/lib/seo/site';
import { JsonLd } from '@/components/seo/JsonLd';
import { collectionLd } from '@/lib/seo/jsonld';
import { guideHref, loadAllGuides } from '@/lib/content/guides';
import { GuideGrid } from '@/components/guide/GuideCards';
import { JobPosters } from '@/components/claude/JobPosters';
import { THAI_SKILLS } from '@/lib/content/thai-skills';
import { loadJobs } from '@/lib/content/use-cases';
import { loadAllVideos } from '@/lib/content/videos';
import { VideoCard } from '@/components/video/VideoCards';

export const metadata: Metadata = {
  title: { absolute: `${SITE.name}: ข่าว AI คู่มือ และบทเรียน AI ภาษาไทย` },
  alternates: { canonical: '/', languages: { 'th-TH': '/' } },
};

// Star counts come from the same hourly source as /skills, so the two pages agree.
export const revalidate = 3600;

/** The questions most people in Thailand search for, by monthly volume. */
const HOME_GUIDES = ['th-ai-passport', 'ai-price', 'ai-free', 'claude', 'what-is-ai', 'which-ai'];

/** Hands out posts section by section so the same story never appears twice on the page. */
function dealer() {
  const used = new Set<string>();
  return (from: BlogPost[], count: number) => {
    const picked = from.filter(p => !used.has(p.slug)).slice(0, count);
    picked.forEach(p => used.add(p.slug));
    return picked;
  };
}

export default async function HomePage() {
  const [posts, chapters, skills, guides, jobs, videos] = await Promise.all([
    loadAllPosts(), loadAllChapters(), loadSkills(), loadAllGuides(), loadJobs(), loadAllVideos(),
  ]);
  const films = videos.filter(v => v.kind === 'film').slice(0, 3);
  const topGuides = HOME_GUIDES.map(s => guides.find(g => g.slug === s)).filter(g => g !== undefined);

  // This page is rebuilt hourly on the server. If the posts cannot be read, fail so the
  // last good version stays up instead of being replaced by a home page with no news.
  if (posts.length === 0) throw new Error('Home page: no posts found in content/blog');
  const starsByRepo = await fetchStarsForRepos(skills.map(s => s.repo));

  const agent = getTopic('agent')!;
  const safety = getTopic('safety')!;
  const business = getTopic('business')!;

  const deal = dealer();
  const top = deal(posts, 5);
  const latest = deal(posts, 4);
  const agentPosts = deal(postsInTopic(posts, agent), 4);
  const safetyPosts = deal(postsInTopic(posts, safety), 8);
  const businessPosts = deal(postsInTopic(posts, business), 6);

  const counts = Object.fromEntries(CORE_LEVELS.map(l => [l, chapters.filter(c => c.level === l).length]));
  const topSkills = skills
    .map(skill => ({ skill, stars: starsByRepo[skill.repo] ?? 0 }))
    .sort((a, b) => b.stars - a.stars)
    .slice(0, 6);

  return (
    <>
      <JsonLd
        data={collectionLd({
          name: `${SITE.name}: ข่าวล่าสุดและคู่มือ`,
          description: SITE.description,
          path: '/',
          items: [
            ...top.map(p => ({ name: p.title, path: `/blog/${p.slug}` })),
            ...topGuides.map(g => ({ name: g.title, path: guideHref(g) })),
          ],
        })}
      />
      <div className="shell pt-4 md:pt-6">
        <h1 className="mb-4 text-[17px] leading-[1.6] font-semibold text-fg-2 md:text-[19px]">
          ข่าวและบทเรียน AI ที่คนไม่ได้เรียนคอมก็อ่านรู้เรื่อง
        </h1>
        <HeroCarousel
          slides={top.map(p => ({
            href: `/blog/${p.slug}`,
            title: p.title,
            category: postLabel(p),
            date: p.date,
            dateLabel: formatPostDate(p.date),
            cover: <PostCover post={p} />,
            thumb: <PostCover post={p} />,
          }))}
        />
        <div className="mt-8"><TopicStrip /></div>
      </div>

      <div className="shell mt-12 flex flex-col gap-16 md:mt-16 md:gap-20">
        <section>
          <SectionHead title="ข่าวล่าสุด" href="/blog" />
          <LeadAndRows posts={latest} />
        </section>

        {films.length > 0 && (
          <section>
            <SectionHead title="คลิปจากช่อง ภาษาคน" href="/videos" note="เรื่อง AI และเรื่องใหญ่ของโลก เล่าให้ฟังในสิบนาที" />
            <div className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
              {films.map(v => <VideoCard key={v.id} video={v} />)}
            </div>
          </section>
        )}

        <section>
          <SectionHead title="คู่มือ AI" href="/guide" note="คำถามที่คนไทยค้นบ่อยที่สุด ตอบตั้งแต่บรรทัดแรก พร้อมแหล่งอ้างอิง" />
          <GuideGrid guides={topGuides} />
        </section>

        <section>
          <SectionHead title="เรียน AI จากศูนย์" href="/curriculum" note="ห้าระดับ เริ่มจากไม่รู้อะไรเลย จนสร้างแอปของตัวเองได้ อ่านฟรี" />
          <LevelPosters counts={counts} />
        </section>

        <section>
          <SectionHead title={agent.label} href={topicHref(agent)} note={agent.blurb} />
          <LeadAndRows posts={agentPosts} />
        </section>

        <section>
          <SectionHead title="Skill ยอดนิยม" href="/skills" note="เครื่องมือเสริมให้ AI เก่งขึ้น เรียงตามจำนวนดาวบน GitHub" />
          <SkillRanking skills={topSkills} />
        </section>

        <section>
          <SectionHead title="ใช้ Claude ทำงาน" href="/claude" note="prompt ภาษาไทยแยกตามสายงาน ก๊อปไปใช้ได้วันนี้" />
          <JobPosters jobs={jobs} extra={{ href: '/skills/thai', title: 'แจก Skill ไทย', note: `${THAI_SKILLS.length} ตัว ฟรี` }} />
        </section>

        <section>
          <SectionHead title={safety.label} href={topicHref(safety)} note={safety.blurb} />
          <Shelf label={`ข่าวหมวด${safety.label}`}>
            {safetyPosts.map(p => <ShelfCard key={p.slug} post={p} />)}
          </Shelf>
        </section>

        <section>
          <SectionHead title="AI Lab" href="/lab" note="บางเรื่องอ่านแล้วงง แต่พอได้ลองกดเล่นเองก็เข้าใจ" />
          <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {LABS.filter(l => l.status !== 'soon').slice(0, 4).map(l => <LabPoster key={l.id} lab={l} />)}
          </div>
        </section>

        <section>
          <SectionHead title={business.label} href={topicHref(business)} note={business.blurb} />
          <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
            {businessPosts.map(p => <TileCard key={p.slug} post={p} />)}
          </div>
        </section>

        <section className="grid items-end overflow-hidden rounded-[24px] bg-[var(--poster-sun)] text-ink md:grid-cols-[1.1fr_1fr]">
          <div className="self-center p-7 md:p-12">
            <h2 className="text-[26px] leading-[1.35] font-bold md:text-[34px]">ทำไมผมถึงทำเว็บนี้</h2>
            <p className="mt-3 max-w-[480px] text-[16px] leading-[1.8]">
              ผมชื่ออ๋อง ทำงานสายธุรกิจมาตลอด ไม่ใช่โปรแกรมเมอร์ เลยเข้าใจดีว่าการเริ่มต้นกับ AI จากศูนย์มันงงแค่ไหน
              เว็บนี้คือสิ่งที่ผมอยากให้มีตอนที่ผมเริ่มเรียนเอง
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[15px] font-semibold text-white no-underline transition-colors hover:bg-[#0B2A66]"
            >
              รู้จักอ๋อง
              <ArrowRight size={17} aria-hidden />
            </Link>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/art/ong-couch.webp" alt="ภาพวาดอ๋องนั่งจิบกาแฟบนโซฟา มีโน้ตบุ๊กบนโต๊ะและสุนัขนอนข้าง ๆ" loading="lazy" className="w-full px-6 pb-6 md:px-8 md:pt-8" />
        </section>
      </div>
    </>
  );
}
