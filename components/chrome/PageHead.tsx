/** Title block at the top of every index page. */
export function PageHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="pt-6 pb-8 md:pt-10 md:pb-10">
      <h1 className="text-[30px] leading-[1.35] font-bold text-fg md:text-[40px]">{title}</h1>
      {children && <p className="mt-2 max-w-[680px] text-[16px] leading-[1.8] text-fg-2 md:text-[17px]">{children}</p>}
    </header>
  );
}
