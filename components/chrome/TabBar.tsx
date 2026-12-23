'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV, isActive } from './nav';

/** Phone-only bar pinned to the bottom edge, within reach of a thumb. */
export function TabBar() {
  const pathname = usePathname() || '/';
  return (
    <div
      role="navigation"
      aria-label="เมนูลัด"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-card pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="grid grid-cols-5">
        {NAV.filter(n => n.tab).map(item => {
          const on = isActive(item, pathname);
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={on ? 'page' : undefined}
                className={`flex h-[60px] flex-col items-center justify-center gap-1 text-[11px] leading-[1.4] font-medium no-underline ${
                  on ? 'text-accent' : 'text-fg-3'
                }`}
              >
                <Icon size={21} strokeWidth={on ? 2.4 : 1.9} aria-hidden />
                {item.short}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
