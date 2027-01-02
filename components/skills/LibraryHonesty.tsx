import { CLIP_STARTERS } from '@/lib/content/clip-starters';
import { LIBRARY_CHECKED } from '@/lib/content/video-library';

/** How the list was made, and what nobody has done. Shown above every list. */
export function LibraryHonesty({ children }: { children?: React.ReactNode }) {
  return (
    <section aria-label="รายการนี้มาจากไหน" className="max-w-[820px] rounded-[18px] bg-mark-bg p-5 md:p-6">
      <p className="text-[15px] leading-[1.5] font-bold text-mark">รายการนี้มาจากไหน</p>
      <p className="mt-1.5 text-[16px] leading-[1.8] text-fg">
        โปรแกรมเป็นคนรวบรวมและตรวจข้อมูลจากหน้า GitHub ของแต่ละตัวเมื่อ {LIBRARY_CHECKED} ยังไม่มีใครที่นี่ลองใช้หรืออ่านโค้ดครบ
        มีแค่ตัวเริ่มต้น {CLIP_STARTERS.length} ตัวที่เปิดอ่านโค้ดส่วนเสี่ยงแล้ว ซึ่งไม่ใช่ทุกบรรทัด และไม่ได้รับประกันว่าปลอดภัย
        {children}
      </p>
    </section>
  );
}
