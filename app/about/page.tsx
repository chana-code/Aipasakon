import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, Eye, MessagesSquare, SlidersHorizontal } from 'lucide-react';
import { AvatarMedia } from '@/components/landing/AvatarMedia';
import { Hero } from '@/components/landing/Hero';
import { SpecialtyBand } from '@/components/landing/SpecialtyBand';
import { ogImageUrl } from '@/lib/seo/site';

const ABOUT_DESC =
  'AI กำลังมาและไม่มีใครหยุดมันได้ — เป้าหมายของ AI ภาษาคน คือช่วยให้คนไทยปรับตัวทัน ด้วยภาษาที่คนเข้าใจจริง ๆ ไม่ใช่ศัพท์เทคนิคที่ยากเกินเข้าถึง';

export const metadata: Metadata = {
  title: 'เกี่ยวกับ AI ภาษาคน และอ๋อง ผู้ก่อตั้ง',
  description: ABOUT_DESC,
  alternates: { canonical: '/about' },
  openGraph: {
    type: 'website',
    url: '/about',
    title: 'เกี่ยวกับเรา',
    description: ABOUT_DESC,
    images: [
      {
        url: ogImageUrl({ title: 'เกี่ยวกับ AI ภาษาคน', tag: 'เกี่ยวกับเรา' }),
        width: 1200,
        height: 630,
        alt: 'เกี่ยวกับ AI ภาษาคน',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'เกี่ยวกับเรา',
    description: ABOUT_DESC,
    images: [ogImageUrl({ title: 'เกี่ยวกับ AI ภาษาคน', tag: 'เกี่ยวกับเรา' })],
  },
};

export default function AboutPage() {
  return (
    <>
      <Hero />
      <SpecialtyBand />

      {/* Header Section */}
      <section className="max-w-[720px] mx-auto px-6 mt-16 mb-14 md:mt-20">
        <h2 className="mb-4 text-[28px] leading-[1.35] font-bold text-fg md:text-[38px]">เกี่ยวกับ AI ภาษาคน</h2>
        <p className="text-[17px] leading-[1.85] text-fg-2">
          AI กำลังมา และไม่มีใครหยุดมันได้ — เป้าหมายของที่นี่คือช่วยให้คนไทยปรับตัวทัน
          ด้วยภาษาที่คนเข้าใจจริงๆ ไม่ใช่ศัพท์เทคนิคที่ยากเกินเข้าถึง
        </p>
      </section>

      {/* Founder Section */}
      <section className="max-w-[720px] mx-auto px-6 mb-20">
        <div
          className="flex flex-col md:flex-row items-center gap-10 rounded-[20px] bg-card p-6 md:items-start md:p-8"
        >
          {/* Avatar: looping face video (B2, cropped to face + white-clipped). The
              mp4 has an opaque near-white bg hidden by mix-blend-mode:multiply inside
              AvatarMedia; the teal circle below is its blend backdrop, so white melts
              into teal and only the navy line-art face shows. Static circle (no
              opacity/transform animation) keeps multiply working. */}
          <div
            className="w-40 h-40 shrink-0 relative overflow-hidden rounded-full bg-[var(--poster-teal)]"
          >
            <AvatarMedia
              cover
              video="/landing/video/ong-face.mp4"
              poster="/landing/avatar/ong-face.png"
              className="h-full w-full"
            />
          </div>

          <div>
            <h2
              className={`text-[28px] leading-[1.3] font-semibold text-fg mb-2`}
            >
              อ๋อง (Ong)
            </h2>
            <p className="mb-4 font-medium text-accent">
              ผู้ก่อตั้งและเรียบเรียงเนื้อหา
            </p>
            <p className="text-[17px] leading-[1.85] text-fg-2 mb-4">
              ผมเรียนจบปริญญาตรี คณะเศรษฐศาสตร์ มหาวิทยาลัยธรรมศาสตร์
              แล้วใช้เวลากว่า 7 ปีในโลกของ Insurtech และ Fintech ในบทบาท VP Commercial —
              เป็นหนึ่งในทีมที่ช่วยขยายสตาร์ทอัพประกันภัยจากบริษัทเล็กๆ จนระดมทุนจากนักลงทุนระดับภูมิภาค
              เติบโตข้ามหลายประเทศในเอเชียตะวันออกเฉียงใต้ และถูกควบรวมโดยกลุ่มบริษัทประกันเทคโนโลยีชั้นนำของภูมิภาคในที่สุด
            </p>
            <p className="text-[17px] leading-[1.85] text-fg-2 mb-4">
              หน้าที่หลักของผมตลอดมาคือการเป็น &ldquo;ล่าม&rdquo; ระหว่างโลกธุรกิจกับเทคโนโลยี —
              แปลสิ่งที่ทีมวิศวกรสร้าง ให้กลายเป็นภาษาที่คนทำธุรกิจฟังแล้วตัดสินใจได้จริง
              และนั่นคือสิ่งเดียวกับที่ผมตั้งใจทำที่นี่กับเรื่อง AI
            </p>
            <p className="text-[17px] leading-[1.85] text-fg-2 italic">
              &ldquo;ผมไม่ได้มาสอนคุณเขียนโค้ด แต่ผมจะสอนคุณสั่งงาน AI ให้เหมือนสั่งงานทีมงานเก่งๆ
              สักคน ด้วยมุมมองของนักธุรกิจ ไม่ใช่นักพัฒนาโปรแกรม&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="max-w-[720px] mx-auto px-6 mb-20">
        <div className="">
          <h2
            className={`text-[28px] leading-[1.3] font-semibold text-fg mb-6`}
          >
            ทำไมต้องเป็นตำรา ไม่ใช่คอนเทนต์
          </h2>
          <div className="space-y-6 text-[17px] leading-[1.85] text-fg-2">
            <p>
              ในยุคที่ข้อมูลล้นทะลัก (Information Overload) การเสพคอนเทนต์รายวันอาจทำให้เรารู้สึก
              &ldquo;ทันโลก&rdquo; แต่กลับไม่มีโครงสร้างความรู้ที่ยั่งยืน
            </p>
            <p>
              <strong>AI ภาษาคน</strong> จึงถูกออกแบบมาให้เป็น &ldquo;ตำราดิจิทัล&rdquo; ที่มีโครงสร้างชัดเจน
              ข้อมูลทุกส่วนจะสะสมพอกพูน (Compounding Knowledge) เพื่อให้คุณต่อยอดได้จริงในระยะยาว
              ไม่ใช่แค่ข่าวที่ผ่านมาแล้วผ่านไป
            </p>
          </div>
        </div>
      </section>

      {/* Framework Section: See → Say → Steer (V-T-J) */}
      <section className="max-w-[720px] mx-auto px-6 mb-20">
        <h2
          className={`text-[28px] leading-[1.3] font-semibold text-fg mb-8`}
        >
          วิธีคิดของเรา: See → Say → Steer
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Vision */}
          <div
            className="rounded-[18px] bg-card p-6"
          >
            <div className="mb-3 text-accent">
              <Eye size={24} aria-hidden />
            </div>
            <h3 className={`text-xl font-semibold text-fg mb-2`}>Vision</h3>
            <p className="text-fg-2 text-sm">
              มองออกว่างานไหนควรใช้ AI และอะไรคือผลลัพธ์ที่ดี
            </p>
          </div>

          {/* Translation */}
          <div
            className="rounded-[18px] bg-card p-6"
          >
            <div className="mb-3 text-accent">
              <MessagesSquare size={24} aria-hidden />
            </div>
            <h3 className={`text-xl font-semibold text-fg mb-2`}>Translation</h3>
            <p className="text-fg-2 text-sm">
              สื่อสารและสั่งงาน AI ให้ได้ตามภาพที่อยู่ในหัว
            </p>
          </div>

          {/* Judgment */}
          <div
            className="rounded-[18px] bg-card p-6"
          >
            <div className="mb-3 text-accent">
              <SlidersHorizontal size={24} aria-hidden />
            </div>
            <h3 className={`text-xl font-semibold text-fg mb-2`}>Judgment</h3>
            <p className="text-fg-2 text-sm">
              ขัดเกลาและตัดสินใจเลือกผลลัพธ์ที่ดีที่สุด
            </p>
          </div>
        </div>
      </section>

      {/* Principles Section */}
      <section className="max-w-[720px] mx-auto px-6 mb-20">
        <h2
          className={`text-[28px] leading-[1.3] font-semibold text-fg mb-8`}
        >
          เราเชื่อแบบนี้
        </h2>
        <div className="space-y-4">
          <div className="flex items-start gap-4 border-b border-line pb-5">
            <Check size={22} strokeWidth={3} aria-hidden className="mt-1 shrink-0 text-accent" />
            <div>
              <h3 className="font-bold text-fg">ภาษาคน ไม่ใช่ศัพท์เทคนิค</h3>
              <p className="text-fg-2 text-sm mt-1">
                ทุกบทเรียนถูกแปลจาก Tech Speak เป็น Business Speak ที่เข้าใจง่ายที่สุด
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 border-b border-line pb-5">
            <Check size={22} strokeWidth={3} aria-hidden className="mt-1 shrink-0 text-accent" />
            <div>
              <h3 className="font-bold text-fg">ลงมือทำได้จริง</h3>
              <p className="text-fg-2 text-sm mt-1">
                เน้นกรณีศึกษาที่เจอในชีวิตการทำงานจริง ไม่ใช่แค่ทฤษฎีในห้องแล็บ
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 border-b border-line pb-5">
            <Check size={22} strokeWidth={3} aria-hidden className="mt-1 shrink-0 text-accent" />
            <div>
              <h3 className="font-bold text-fg">ซื่อสัตย์เรื่องข้อจำกัดของ AI</h3>
              <p className="text-fg-2 text-sm mt-1">
                เราบอกชัดเจนว่าอะไรที่ AI ทำไม่ได้ และอะไรที่มนุษย์ยังต้องควบคุม
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 border-b border-line pb-5">
            <Check size={22} strokeWidth={3} aria-hidden className="mt-1 shrink-0 text-accent" />
            <div>
              <h3 className="font-bold text-fg">ฟรีและอัปเดตเรื่อยๆ</h3>
              <p className="text-fg-2 text-sm mt-1">
                ความรู้พื้นฐานควรเข้าถึงได้ทุกคน และเราจะปรับปรุงเนื้อหาให้ทันสมัยอยู่เสมอ
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How the content is made. Linked from every guide and from the Organization markup. */}
      <section id="how-we-work" className="max-w-[720px] mx-auto px-6 mb-20 scroll-mt-[96px]">
        <h2 className="text-[28px] leading-[1.3] font-semibold text-fg mb-6">เนื้อหาในเว็บนี้ทำยังไง</h2>
        <div className="space-y-4 text-[17px] leading-[1.85] text-fg-2">
          <p>
            <strong className="text-fg">คู่มือ</strong> ร่างด้วย AI จากหน้าเว็บทางการ เอกสารของผู้ผลิต และงานวิจัย ทุกหน้ามีรายการแหล่งอ้างอิงให้กดตรวจเองได้
            และบอกวันที่ตรวจข้อมูลล่าสุดไว้ใต้ชื่อเรื่อง
          </p>
          <p>
            <strong className="text-fg">ราคา</strong> มาจากหน้าราคาของผู้ให้บริการโดยตรง ถ้าไม่มีราคาเป็นเงินบาท เราแปลงให้และเขียนกำกับว่า &ldquo;ราว&rdquo;
          </p>
          <p>
            <strong className="text-fg">สิ่งที่ยังยืนยันไม่ได้</strong> เราบอกตรง ๆ ว่ายังไม่มีข้อมูล ไม่เดาแทน และไม่อ้างว่าทดสอบเองถ้าไม่ได้ทดสอบ
          </p>
        </div>
      </section>

      {/* CTA Band */}
      <section className="max-w-[720px] mx-auto px-6 ">
        <div className="rounded-[24px] bg-[var(--poster-teal)] p-8 text-ink md:p-12">
          <h2
            className={`text-[28px] leading-[1.3] font-semibold  mb-4`}
          >
            พร้อมเริ่มหรือยัง?
          </h2>
          <p className="text-[17px] leading-[1.85] mb-8 max-w-md">
            เริ่มต้นสร้างรากฐานที่แข็งแรง เพื่อให้คุณก้าวไปข้างหน้าพร้อมกับ AI อย่างมั่นใจ
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/what-is-ai"
              className="rounded-full bg-ink px-7 py-3 text-[15px] font-semibold text-white no-underline transition-colors hover:bg-[#0B2A66] flex items-center justify-center gap-2"
            >
              เริ่มที่พื้นฐาน{' '}
              <ArrowRight size={17} aria-hidden />
            </Link>
            <Link
              href="/curriculum"
              className="rounded-full border-2 border-ink px-7 py-2.5 text-[15px] font-semibold text-ink no-underline transition-colors hover:bg-ink hover:text-white flex items-center justify-center"
            >
              ดูหลักสูตรทั้งหมด
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
