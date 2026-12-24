/** Questions left open for everyone to read; the same list feeds the FAQ markup. */
export function Faq({ items, title = 'คำถามที่พบบ่อย' }: { items: { q: string; a: string }[]; title?: string }) {
  if (items.length === 0) return null;
  return (
    <section className="mt-14">
      <h2 id="faq" className="scroll-mt-[96px] text-[24px] font-bold text-fg md:text-[28px]">{title}</h2>
      <div className="mt-3 divide-y divide-line">
        {items.map(f => (
          <div key={f.q} className="py-5">
            <h3 className="text-[18px] leading-[1.5] font-semibold text-fg">{f.q}</h3>
            <p className="mt-1.5 text-[16px] leading-[1.8] text-fg-2">{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Sources({ items }: { items: { title: string; url: string }[] }) {
  if (items.length === 0) return null;
  return (
    <section className="mt-12 border-t border-line pt-7">
      <h2 className="text-[18px] font-bold text-fg">แหล่งอ้างอิง</h2>
      <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-[15px] leading-[1.7] text-fg-3">
        {items.map(s => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-fg-2 underline underline-offset-4 hover:text-accent">{s.title}</a>
            {' '}<span className="text-[13px]">{new URL(s.url).hostname.replace(/^www\./, '')}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
