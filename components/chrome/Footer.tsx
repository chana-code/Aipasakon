import Link from 'next/link';
import { SITE } from '@/lib/seo/site';
import { CATEGORIES, COMPANIES, topicHref } from '@/lib/content/topics';
import { CORE_LEVELS, LEVEL_META } from '@/lib/content/levels';
import { Wordmark } from './Wordmark';

const COLUMNS: { title: string; links: { href: string; label: string }[] }[] = [
  { title: 'ข่าว AI', links: CATEGORIES.map(t => ({ href: topicHref(t), label: t.label })) },
  { title: 'บริษัท', links: COMPANIES.map(t => ({ href: topicHref(t), label: t.label })) },
  { title: 'บทเรียน', links: CORE_LEVELS.map(l => ({ href: `/${l}`, label: LEVEL_META[l].label_th })) },
  {
    title: 'คู่มือและเครื่องมือ',
    links: [
      { href: '/guide', label: 'คู่มือ AI' },
      { href: '/guide/ai-price', label: 'ราคา AI' },
      { href: '/guide/ai-free', label: 'AI ฟรี' },
      { href: '/skills', label: 'รวม Skill' },
      { href: '/skills/thai', label: 'แจก Skill ไทย' },
      { href: '/claude', label: 'ใช้ Claude ทำงาน' },
      { href: '/lab', label: 'AI Lab' },
      { href: '/videos', label: 'วิดีโอ' },
      { href: '/glossary', label: 'คำศัพท์ AI' },
      { href: '/about', label: 'เกี่ยวกับเรา' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-20 bg-card pb-[calc(60px+env(safe-area-inset-bottom))] md:mt-24 lg:pb-0">
      <div className="shell grid gap-10 py-12 lg:grid-cols-[1.3fr_3fr] lg:gap-14 lg:py-14">
        <div>
          <Wordmark />
          <p className="mt-4 max-w-[300px] text-[15px] leading-[1.75] text-fg-2">
            {SITE.tagline} ข่าว คู่มือ และบทเรียน AI ภาษาไทย ทำโดยคนทำธุรกิจ ไม่ใช่โปรแกรมเมอร์
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-4">
          {COLUMNS.map(col => (
            <nav key={col.title} aria-label={col.title}>
              <p className="mb-3 text-[16px] font-bold text-accent">{col.title}</p>
              <ul className="space-y-1">
                {col.links.map(l => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-block py-1 text-[15px] leading-[1.6] text-fg-2 no-underline transition-colors hover:text-fg">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="shell">
        <p className="flex flex-wrap gap-x-5 border-t border-line py-5 text-[13px] text-fg-3">
          <span>© {new Date().getFullYear()} {SITE.name}</span>
          <Link href="/privacy" className="text-fg-3 no-underline transition-colors hover:text-fg">นโยบายความเป็นส่วนตัว</Link>
          <Link href="/terms" className="text-fg-3 no-underline transition-colors hover:text-fg">เงื่อนไขการใช้งาน</Link>
          <Link href="/credits" className="text-fg-3 no-underline transition-colors hover:text-fg">เครดิตภาพ</Link>
        </p>
      </div>
    </footer>
  );
}
