import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Crumbs } from '@/components/chrome/Crumbs';
import { SectionHead } from '@/components/news/SectionHead';
import { JsonLd } from '@/components/seo/JsonLd';
import { LibraryHonesty } from '@/components/skills/LibraryHonesty';
import { PhoneNote } from '@/components/skills/PhoneNote';
import { PictureRights } from '@/components/skills/PictureRights';
import { VideoLibrary } from '@/components/skills/VideoLibrary';
import { LIBRARY_PAGES, LIBRARY_PATH, THAI_GROUP, libraryHref, libraryRows } from '@/lib/content/video-library';
import { breadcrumbLd } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/page-metadata';

type Props = { params: Promise<{ group: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => LIBRARY_PAGES.map(g => ({ group: g.key }));

const title = (make: string, n: number) => `Skill Claude ${make} แจกฟรี ${n} ตัว`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { group } = await params;
  const page = LIBRARY_PAGES.find(g => g.key === group);
  if (!page) return {};
  const n = (await libraryRows(page.key)).length;
  return pageMetadata({
    title: title(page.make, n),
    description: `รวม Skill และเทมเพลตสำหรับ Claude ที่ใช้${page.make} ${n} ตัว เจ้าของแจกฟรีบน GitHub บอกสัญญาอนุญาต จำนวนดาว และเรื่องคีย์ พร้อมวิธีตรวจก่อนติดตั้ง`,
    path: libraryHref(page.key),
    tag: 'รวม Skill',
  });
}

/** What each label on a row means, and what it does not. */
const LEGEND = [
  ['มีภาษาไทย', 'หน้าของเขามีข้อความไทยหรือบอกว่ารองรับไทย ไม่ได้แปลว่าคนไทยทำ'],
  ['ไม่ต้องใช้คีย์', 'หน้าของเขาบอกไว้แบบนั้น คีย์คือรหัสที่ผูกกับบัญชีของบริการอื่น เช่น เสียงพากย์หรือวาดภาพ ซึ่งมักคิดเงินตามที่ใช้'],
  ['อาจต้องใช้คีย์', 'หน้าของเขาพูดถึงคีย์ แต่อาจเป็นแค่ทางเลือก ถ้าไม่มีป้ายเรื่องคีย์ แปลว่าเขาไม่ได้พูดถึง'],
  ['หน้าโปรเจกต์ไม่ได้พูดถึง Claude', 'อาจเขียนมาสำหรับ AI ตัวอื่น ให้ Claude อ่านก่อนว่าใช้กับมันได้ไหม'],
  ['พูดถึง Mac, Windows', 'มีชื่อระบบนี้ในหน้าของเขา ไม่ได้แปลว่าทดสอบแล้ว'],
  ['ใช้ Remotion', 'โปรแกรมทำวิดีโอที่ฟรีสำหรับบุคคลและบริษัทไม่เกิน 3 คน บริษัทใหญ่กว่านั้นต้องซื้อสิทธิ์'],
  ['MIT, Apache', 'ใช้และแก้ต่อได้ โดยเก็บชื่อเจ้าของกับไฟล์สัญญาไว้ คำว่า "มีเงื่อนไขเพิ่ม" ต้องเปิดอ่านเอง'],
  ['GPL, AGPL', 'ใช้และแก้ได้ แต่ถ้าแจกฉบับที่แก้ ต้องเปิดโค้ดให้คนอื่นด้วย'],
] as const;

export default async function LibraryGroupPage({ params }: Props) {
  const { group } = await params;
  const page = LIBRARY_PAGES.find(g => g.key === group);
  if (!page) notFound();
  const rows = await libraryRows(page.key);

  return (
    <div className="shell">
      <JsonLd
        data={breadcrumbLd([
          { name: 'รวม Skill', path: '/skills' },
          { name: 'คลัง Skill ทำวิดีโอ', path: LIBRARY_PATH },
          { name: page.label, path: libraryHref(page.key) },
        ])}
      />
      <div className="py-4 md:py-5">
        <Crumbs items={[{ label: 'รวม Skill', href: '/skills' }, { label: 'คลัง Skill ทำวิดีโอ', href: LIBRARY_PATH }]} />
      </div>
      <h1 className="max-w-[820px] text-[28px] leading-[1.4] font-bold text-fg md:text-[40px] md:leading-[1.35]">{title(page.make, rows.length).replace(/ ตัว$/, '\u00A0ตัว')}</h1>
      <PhoneNote className="mt-3" />
      <div className="mt-6 md:mt-7">
        <LibraryHonesty>
          {' '}<Link href={`${LIBRARY_PATH}#check`}>ให้ Claude ตรวจก่อนติดตั้ง</Link> แล้ว<Link href={`${LIBRARY_PATH}#tune`}>ปรับเป็นแบบของคุณ</Link>
        </LibraryHonesty>
      </div>

      <details className="mt-4 max-w-[820px] rounded-[18px] bg-card px-5 py-4 md:px-6">
        <summary className="cursor-pointer text-[16px] leading-[1.5] font-semibold text-fg">ป้ายแต่ละอันแปลว่าอะไร</summary>
        <dl className="mt-3">
          {LEGEND.map(([label, meaning]) => (
            <div key={label} className="border-t border-line py-3 sm:grid sm:grid-cols-[190px_1fr] sm:gap-4">
              <dt className="text-[15px] leading-[1.65] font-semibold text-fg">{label}</dt>
              <dd className="text-[15px] leading-[1.65] text-fg-2">{meaning}</dd>
            </div>
          ))}
        </dl>
      </details>

      <div className="mt-6">
        <VideoLibrary rows={rows} thaiFilter={page.key !== THAI_GROUP.key} />
        {rows.some(r => r.shot) && <PictureRights className="mt-10 max-w-[740px]" />}
      </div>

      <section data-pagefind-ignore className="mt-14 md:mt-16">
        <SectionHead title="แนวอื่น" href={LIBRARY_PATH} linkLabel="คลังทั้งหมด" />
        <ul className="flex flex-wrap gap-2">
          {LIBRARY_PAGES.filter(g => g.key !== page.key).map(g => (
            <li key={g.key}>
              <Link href={libraryHref(g.key)} className="inline-block rounded-full bg-card px-4 py-2 text-[15px] leading-[1.5] font-medium text-fg-2 no-underline transition-colors hover:bg-sunk hover:text-fg">
                {g.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
