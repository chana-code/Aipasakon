import Link from 'next/link';
import { GUIDE_KINDS, KIND_META, guideHref, loadAllGuides } from '@/lib/content/guides';
import { PageHead } from '@/components/chrome/PageHead';
import { SectionHead } from '@/components/news/SectionHead';
import { GuideGrid } from '@/components/guide/GuideCards';
import { JsonLd } from '@/components/seo/JsonLd';
import { collectionLd } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/page-metadata';

const TITLE = 'คู่มือ AI ภาษาไทย';
const DESC =
  'รวมคำตอบเรื่อง AI ที่คนไทยถามบ่อย ราคา ChatGPT Claude Gemini เป็นเงินบาท ใช้ฟรีได้แค่ไหน แต่ละตัวต่างกันยังไง และศัพท์ AI อธิบายเป็นภาษาคน';

export const metadata = pageMetadata({ title: TITLE, description: DESC, path: '/guide' });

export default async function GuideIndex() {
  const guides = await loadAllGuides();
  const groups = GUIDE_KINDS.map(kind => ({ kind, items: guides.filter(g => g.kind === kind) })).filter(g => g.items.length > 0);

  return (
    <div className="shell">
      <JsonLd data={collectionLd({ name: TITLE, description: DESC, path: '/guide', items: guides.map(g => ({ name: g.title, path: guideHref(g) })) })} />
      <PageHead title={TITLE}>
        หนึ่งหน้าตอบหนึ่งคำถาม คำตอบอยู่บรรทัดแรก ข้อมูลทุกหน้ามีแหล่งอ้างอิงและบอกวันที่ตรวจล่าสุด
      </PageHead>
      <nav aria-label="หมวดคู่มือ" className="shelf -mx-4 mb-12 gap-2 px-4 md:mx-0 md:px-0">
        {groups.map(({ kind }) => (
          <a key={kind} href={`#${kind}`} className="rounded-full bg-card px-3.5 py-1.5 text-[14px] leading-[1.5] font-medium whitespace-nowrap text-fg-2 no-underline transition-colors hover:bg-sunk hover:text-fg">
            {KIND_META[kind].label}
          </a>
        ))}
      </nav>
      <div className="flex flex-col gap-14 md:gap-16">
        {groups.map(({ kind, items }) => (
          <section key={kind} id={kind} className="scroll-mt-[96px]">
            <SectionHead title={KIND_META[kind].label} note={KIND_META[kind].blurb} />
            <GuideGrid guides={items} />
          </section>
        ))}
      </div>
      <p className="mt-14 text-[16px] leading-[1.8] text-fg-2">
        หาคำสั้น ๆ คำเดียวอยู่ใช่ไหม เปิด <Link href="/glossary">คำศัพท์ AI</Link> หรืออยากเข้าใจทั้งเรื่องตั้งแต่ต้น เริ่มที่ <Link href="/curriculum">บทเรียน AI</Link>
      </p>
    </div>
  );
}
