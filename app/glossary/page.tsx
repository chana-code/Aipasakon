import { loadGlossary } from '@/lib/content/glossary';
import { GlossaryFilter } from '@/components/glossary/GlossaryFilter';
import { PageHead } from '@/components/chrome/PageHead';
import { pageMetadata } from '@/lib/seo/page-metadata';
import { JsonLd } from '@/components/seo/JsonLd';
import { collectionLd } from '@/lib/seo/jsonld';

const GLOSSARY_DESC =
  'รวมคำศัพท์ AI ที่เจอบ่อย อธิบายเป็นภาษาไทยเข้าใจง่าย พร้อมลิงก์ไปบทเรียนเต็ม';

export const metadata = pageMetadata({ title: 'สารานุกรมศัพท์ AI', description: GLOSSARY_DESC, path: '/glossary', tag: 'คำศัพท์' });

export default async function GlossaryPage() {
  const entries = (await loadGlossary()).slice().sort((a, b) =>
    a.term_en.localeCompare(b.term_en)
  );

  return (
    <div className="shell">
      <JsonLd
        data={collectionLd({
          name: 'สารานุกรมศัพท์ AI',
          description: GLOSSARY_DESC,
          path: '/glossary',
          items: entries.map((e) => ({
            name: e.term_th ? `${e.term_en} (${e.term_th})` : e.term_en,
            path: e.full_chapter ?? '/glossary',
          })),
        })}
      />
      <PageHead title="คำศัพท์ AI">
        {entries.length} คำที่เจอบ่อยในข่าวและบทเรียน อธิบายสั้น ๆ เป็นภาษาคน คำไหนอยากรู้ลึกกว่านี้ กดไปอ่านบทเต็มได้
      </PageHead>
      <GlossaryFilter entries={entries} />
    </div>
  );
}
