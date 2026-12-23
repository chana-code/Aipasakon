import { loadGlossary } from '@/lib/content/glossary';
import { GlossaryFilter } from '@/components/glossary/GlossaryFilter';
import { PageHead } from '@/components/chrome/PageHead';
import { pageMetadata } from '@/lib/seo/page-metadata';
import { JsonLd } from '@/components/seo/JsonLd';
import { glossaryLd } from '@/lib/seo/jsonld';
import { GLOSSARY_GUIDES } from '@/lib/content/glossary';
import { loadAllGuides } from '@/lib/content/guides';

const GLOSSARY_DESC =
  'รวมคำศัพท์ AI ที่เจอบ่อย เช่น LLM, token, prompt, agent, MCP, RAG อธิบายความหมายเป็นภาษาไทยสั้น ๆ พร้อมลิงก์ไปอ่านต่อ';

export const metadata = pageMetadata({ title: 'คำศัพท์ AI ภาษาไทย รวมความหมายที่เจอบ่อย', description: GLOSSARY_DESC, path: '/glossary', tag: 'คำศัพท์' });

export default async function GlossaryPage() {
  const entries = (await loadGlossary()).slice().sort((a, b) =>
    a.term_en.localeCompare(b.term_en)
  );

  const live = new Set((await loadAllGuides()).map(g => g.slug));
  const guideLinks = Object.fromEntries(Object.entries(GLOSSARY_GUIDES).filter(([, slug]) => live.has(slug)));

  return (
    <div className="shell">
      <JsonLd
        data={glossaryLd({
          name: 'คำศัพท์ AI ภาษาไทย',
          description: GLOSSARY_DESC,
          path: '/glossary',
          terms: entries.map(e => ({ name: e.term_en, alternateName: e.term_th ?? undefined, description: e.definition_th })),
        })}
      />
      <PageHead title="คำศัพท์ AI">
        {entries.length} คำที่เจอบ่อยในข่าวและบทเรียน อธิบายสั้น ๆ เป็นภาษาคน คำไหนอยากรู้ลึกกว่านี้ กดไปอ่านบทเต็มได้
      </PageHead>
      <GlossaryFilter entries={entries} guides={guideLinks} />
    </div>
  );
}
