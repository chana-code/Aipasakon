import type { Metadata } from 'next';
import { PageHead } from '@/components/chrome/PageHead';
import { LIBRARY, artSrc } from '@/lib/content/cover';

export const metadata: Metadata = {
  title: 'เครดิตภาพ',
  description: 'ที่มา ผู้ถ่าย และสัญญาอนุญาตของภาพประกอบทุกภาพในเว็บ AI ภาษาคน',
  alternates: { canonical: '/credits' },
  // Useful to photographers, not to someone searching about AI.
  robots: { index: false },
};

/** Most of the photos ask for their maker to be named. This is where every one of them is. */
export default function CreditsPage() {
  return (
    <div className="shell">
      <PageHead title="เครดิตภาพ">
        ภาพบนปกข่าวมาจาก Wikimedia Commons ทุกภาพอนุญาตให้นำมาใช้ได้ เราตัดพื้นหลังออกและปรับเป็นสีน้ำเงินขาว ขอบคุณเจ้าของภาพทุกคน
        ส่วนภาพวาดอ๋องและต้นอ่อนเป็นของเว็บเราเอง
      </PageHead>
      <ul data-pagefind-ignore className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(LIBRARY).map(([name, art]) => (
          <li key={name} className="grid grid-cols-[84px_1fr] items-center gap-4 rounded-[16px] bg-card p-3">
            <span className="flex h-[84px] items-center justify-center rounded-[10px] bg-sunk p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={artSrc(name)} alt="" loading="lazy" className="h-full w-full object-contain" />
            </span>
            <span className="min-w-0 text-[14px] leading-[1.6]">
              <a href={art.source} target="_blank" rel="noopener" className="line-clamp-2 font-semibold break-words text-fg underline-offset-4 hover:text-accent hover:underline">{art.title}</a>
              <span className="line-clamp-2 break-words text-fg-2">{art.by}</span>
              {art.license_url ? (
                <a href={art.license_url} target="_blank" rel="noopener" className="text-fg-3 underline-offset-4 hover:text-accent hover:underline">{art.license}</a>
              ) : (
                <span className="text-fg-3">{art.license}</span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
