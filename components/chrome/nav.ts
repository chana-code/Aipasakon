import { Blocks, BookA, BookOpenCheck, BriefcaseBusiness, FlaskConical, GraduationCap, House, Newspaper, Play, type LucideIcon } from 'lucide-react';

export type NavItem = { href: string; label: string; short: string; icon: LucideIcon; match: string[]; tab?: boolean; menuOnly?: boolean };

/** The one list behind the header (seven links), the phone tab bar (five) and the phone menu (all of them). */
export const NAV: NavItem[] = [
  { href: '/', label: 'หน้าแรก', short: 'หน้าแรก', icon: House, match: ['/'], tab: true },
  { href: '/blog', label: 'ข่าว AI', short: 'ข่าว', icon: Newspaper, match: ['/blog'], tab: true },
  { href: '/guide', label: 'คู่มือ AI', short: 'คู่มือ', icon: BookOpenCheck, match: ['/guide'], tab: true },
  {
    href: '/curriculum', label: 'บทเรียน', short: 'บทเรียน', icon: GraduationCap, tab: true,
    match: ['/curriculum', '/what-is-ai', '/products', '/pro-usage', '/in-practice', '/vibe-coding'],
  },
  { href: '/videos', label: 'วิดีโอ', short: 'วิดีโอ', icon: Play, match: ['/videos'] },
  { href: '/skills', label: 'รวม Skill', short: 'Skill', icon: Blocks, match: ['/skills'], tab: true },
  { href: '/claude', label: 'ใช้ Claude ทำงาน', short: 'Claude', icon: BriefcaseBusiness, match: ['/claude'], menuOnly: true },
  { href: '/lab', label: 'AI Lab', short: 'Lab', icon: FlaskConical, match: ['/lab'] },
  { href: '/glossary', label: 'คำศัพท์', short: 'คำศัพท์', icon: BookA, match: ['/glossary'], menuOnly: true },
];

export function isActive(item: NavItem, pathname: string): boolean {
  return item.match.some(m => (m === '/' ? pathname === '/' : pathname === m || pathname.startsWith(`${m}/`)));
}
