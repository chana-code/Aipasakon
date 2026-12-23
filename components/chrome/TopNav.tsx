'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Search, X } from 'lucide-react';
import { AuthButton } from '@/components/auth/AuthButton';
import { NAV, isActive } from './nav';
import { Wordmark } from './Wordmark';

export function TopNav() {
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 bg-page">
      <div className="shell flex h-16 items-center gap-3 lg:h-[72px] lg:gap-6">
        <Link href="/" aria-label="AI ภาษาคน หน้าแรก" className="flex shrink-0 no-underline">
          <Wordmark />
        </Link>

        <form action="/search" role="search" className="relative ml-auto min-w-0 flex-1 lg:mx-auto lg:max-w-[300px]">
          <input
            type="search"
            name="q"
            aria-label="ค้นหาในเว็บ"
            placeholder="ค้นหา"
            className="h-10 w-full rounded-full border border-line-strong bg-transparent pr-11 pl-4 text-[15px] text-fg placeholder:text-fg-3 focus:border-accent focus:outline-none"
          />
          <button
            type="submit"
            aria-label="ค้นหา"
            className="absolute top-0 right-0 flex h-10 w-11 cursor-pointer items-center justify-center rounded-full text-fg-2 transition-colors hover:text-accent"
          >
            <Search size={18} aria-hidden />
          </button>
        </form>

        <nav aria-label="เมนูหลัก" className="hidden items-center gap-5 lg:flex xl:gap-6">
          {NAV.filter(n => !n.menuOnly).map(item => {
            const on = isActive(item, pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={on ? 'page' : undefined}
                className={`border-b-2 pt-0.5 text-[15px] leading-[1.7] font-medium whitespace-nowrap no-underline transition-colors ${
                  on ? 'border-accent text-fg' : 'border-transparent text-fg-3 hover:text-fg'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <AuthButton />
        </nav>

        <button
          type="button"
          aria-label={open ? 'ปิดเมนู' : 'เปิดเมนู'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(v => !v)}
          className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[10px] bg-card text-accent lg:hidden"
        >
          {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="เมนู" className="absolute inset-x-0 top-full border-t border-line bg-page pb-6 lg:hidden">
          <div className="shell flex flex-col">
            {[...NAV, { href: '/videos', label: 'วิดีโอ', match: ['/videos'] }, { href: '/about', label: 'เกี่ยวกับเรา', match: ['/about'] }].map(item => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-3.5 text-[17px] font-medium text-fg no-underline"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-5"><AuthButton /></div>
          </div>
        </nav>
      )}
    </header>
  );
}
