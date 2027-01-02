import Link from 'next/link';

/** What a template cannot do for you, and what an installed skill can do to your computer. */
export function ClipNote({ className = '' }: { className?: string }) {
  return (
    <section aria-label="อ่านก่อนเริ่ม" className={`rounded-[18px] bg-mark-bg p-5 md:p-6 ${className}`}>
      <p className="text-[15px] leading-[1.5] font-bold text-mark">อ่านก่อนเริ่ม</p>
      <p className="mt-1.5 text-[16px] leading-[1.8] text-fg">
        แบบสำเร็จช่วยให้ทำคลิปเสร็จ แต่สร้างช่องแทนคุณไม่ได้ ทาง YouTube อาจไม่จ่ายเงินให้ช่องที่คลิปดูเหมือนทำจากแบบเดียวกันไปหมด
        เรื่องที่เล่า ข้อเท็จจริง และมุมมองต้องมาจากคุณเอง{' '}
        <a href="https://support.google.com/youtube/answer/1311392?hl=th" target="_blank" rel="noopener noreferrer">อ่านนโยบายของ YouTube</a>
      </p>
      <p className="mt-3 text-[16px] leading-[1.8] text-fg">
        Skill ที่ติดตั้งแล้วสั่งโปรแกรมให้ทำงานบนเครื่องคุณได้ <Link href="/skills/video#check">ให้ Claude อ่านตรวจก่อนติดตั้งทุกครั้ง</Link>
      </p>
    </section>
  );
}
