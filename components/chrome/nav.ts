import { Blocks, BookA, FlaskConical, GraduationCap, House, Newspaper, type LucideIcon } from 'lucide-react';

export type NavItem = { href: string; label: string; short: string; icon: LucideIcon; match: string[]; tab?: boolean };

/** The one list behind the header, the phone menu and the phone tab bar. */
export const NAV: NavItem[] = [
  { href: '/', label: 'หน้าแรก', short: 'หน้าแรก', icon: House, match: ['/'], tab: true },
  { href: '/blog', label: 'ข่าว AI', short: 'ข่าว', icon: Newspaper, match: ['/blog'], tab: true },
  {
    href: '/curriculum', label: 'บทเรียน', short: 'บทเรียน', icon: GraduationCap, tab: true,
    match: ['/curriculum', '/what-is-ai', '/products', '/pro-usage', '/in-practice', '/vibe-coding'],
  },
  { href: '/skills', label: 'รวม Skill', short: 'Skill', icon: Blocks, match: ['/skills'], tab: true },
  { href: '/lab', label: 'AI Lab', short: 'Lab', icon: FlaskConical, match: ['/lab'], tab: true },
  { href: '/glossary', label: 'คำศัพท์', short: 'คำศัพท์', icon: BookA, match: ['/glossary'] },
];

export function isActive(item: NavItem, pathname: string): boolean {
  return item.match.some(m => (m === '/' ? pathname === '/' : pathname === m || pathname.startsWith(`${m}/`)));
}
