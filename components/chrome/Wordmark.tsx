/** Brand lockup for dark surfaces: Ong's face on teal, then the name with คน picked out, as in the logo. */
export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="block h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[var(--poster-teal)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/art/ong-face.webp" alt="" width={40} height={40} className="h-full w-full translate-y-[2px] scale-95 object-contain" />
      </span>
      <span className="text-[21px] leading-none font-extrabold whitespace-nowrap text-fg">
        AI ภาษา<span className="text-accent">คน</span>
      </span>
    </span>
  );
}
