import { labsBySection } from '@/lib/lab/registry';
import { PageHead } from '@/components/chrome/PageHead';
import { SectionHead } from '@/components/news/SectionHead';
import { LabPoster } from '@/components/portal/LabPosters';
import { pageMetadata } from '@/lib/seo/page-metadata';

const LAB_DESC = 'เครื่องมือทดลองแบบกดเล่นได้ ให้เห็นกับตาว่า AI คิดและทำงานอย่างไร แต่ละชิ้นจับคู่กับบทเรียน';

export const metadata = pageMetadata({ title: 'AI Lab — เล่นกับ AI ให้เข้าใจจริง', description: LAB_DESC, path: '/lab' });

export default function LabPage() {
  const groups = labsBySection();
  return (
    <div className="shell">
      <PageHead title="AI Lab">{LAB_DESC}</PageHead>
      <div className="flex flex-col gap-14 md:gap-16">
        {groups.map(group => (
          <section key={group.key}>
            <SectionHead title={group.label_th} />
            <div className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
              {group.labs.map(lab => <LabPoster key={lab.id} lab={lab} />)}
            </div>
          </section>
        ))}
        {groups.length === 0 && <p className="text-fg-3">ยังไม่มีแล็บ</p>}
      </div>
    </div>
  );
}
