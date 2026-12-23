import Link from 'next/link';
import { loadAllPosts } from '@/lib/content/blog';
import { LeadAndRows } from '@/components/news/PostCards';
import { SectionHead } from '@/components/news/SectionHead';

export default async function NotFound() {
  const latest = (await loadAllPosts()).slice(0, 4);
  return (
    <div className="shell pt-6 md:pt-8">
      <section className="grid items-end overflow-hidden rounded-[24px] bg-[var(--poster-coral)] text-ink md:grid-cols-[1.2fr_1fr]">
        <div className="self-center p-7 md:p-12">
          <h1 className="text-[30px] leading-[1.35] font-extrabold md:text-[44px]">ไม่เจอหน้านี้</h1>
          <p className="mt-2 max-w-[440px] text-[17px] leading-[1.8]">ลิงก์อาจพิมพ์ผิด หรือหน้านี้ถูกย้ายไปแล้ว ลองค้นหาจากช่องด้านบน หรือเริ่มใหม่จากตรงนี้</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/" className="rounded-full bg-ink px-6 py-3 text-[15px] font-semibold text-white no-underline transition-colors hover:bg-[#0B2A66]">กลับหน้าแรก</Link>
            <Link href="/curriculum" className="rounded-full border-2 border-ink px-6 py-2.5 text-[15px] font-semibold text-ink no-underline transition-colors hover:bg-ink hover:text-white">ไปที่บทเรียน</Link>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/art/ong-think.webp" alt="" className="mx-auto max-h-[340px] w-full object-contain object-bottom" />
      </section>
      {/* Pages rendered on request may not have the post files beside them. */}
      {latest.length > 0 && (
        <section className="mt-14 md:mt-16">
          <SectionHead title="ข่าวล่าสุด" href="/blog" />
          <LeadAndRows posts={latest} />
        </section>
      )}
    </div>
  );
}
