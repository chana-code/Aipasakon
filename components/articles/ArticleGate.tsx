import { Lock } from 'lucide-react';
import { AuthForm } from '@/components/auth/AuthForm';

export function ArticleGate({
  title,
  summary,
  slug,
}: {
  title: string;
  summary?: string;
  slug: string;
}) {
  return (
    <div className="max-w-[560px] mx-auto py-12">
      <div className="flex items-center gap-2 text-fg-3 mb-3">
        <Lock size={18} />
        <span className="text-sm">เนื้อหาสำหรับสมาชิก</span>
      </div>
      <h1 className="text-2xl font-bold text-fg mb-2">{title}</h1>
      {summary && <p className="text-fg-2 mb-6">{summary}</p>}
      <div className="rounded-lg border border-line bg-sunk p-6">
        <p className="font-semibold text-fg mb-4">เข้าสู่ระบบเพื่ออ่านบทความนี้</p>
        <AuthForm mode="login" redirectTo={`/articles/${slug}`} />
      </div>
    </div>
  );
}
