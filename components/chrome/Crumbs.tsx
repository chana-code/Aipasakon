import Link from 'next/link';

/** "ข่าว AI | ความปลอดภัย": where this page lives, last item in accent. */
export function Crumbs({ items }: { items: { label: string; href: string }[] }) {
  return (
    <nav aria-label="ตำแหน่งในเว็บ" className="flex flex-wrap items-center gap-x-2.5 text-[15px] leading-[1.6] font-semibold">
      {items.map((it, i) => (
        <span key={it.label} className="flex items-center gap-x-2.5">
          {i > 0 && <span aria-hidden className="h-4 w-px bg-line-strong" />}
          <Link
            href={it.href}
            className={`no-underline underline-offset-4 hover:underline ${i === items.length - 1 ? 'text-accent' : 'text-fg'}`}
          >
            {it.label}
          </Link>
        </span>
      ))}
    </nav>
  );
}
