import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthForm } from '@/components/auth/AuthForm';

export const metadata: Metadata = {
  title: 'เข้าสู่ระบบ',
  description: 'เข้าสู่ระบบ AI ภาษาคน เพื่ออ่านต่อจากที่ค้างไว้',
  robots: { index: false, follow: true },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const redirectTo = next ?? '/learn';

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-12">
      {/* Card */}
      <div className="w-full max-w-[440px]">
        <div className="rounded-[20px] bg-card p-6 md:p-10">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-[28px] leading-[1.3] font-semibold text-fg mb-2">
              เข้าสู่ระบบ
            </h1>
            <p className="text-[14px] font-medium text-fg-3">
              ยินดีต้อนรับกลับมา อ่านต่อจากที่ค้างไว้ได้เลย
            </p>
          </div>

          {/* Auth form (Google + divider + email/password + submit) */}
          <AuthForm mode="login" redirectTo={redirectTo} />

          {/* Footer link */}
          <div className="mt-8 text-center">
            <p className="text-[14px] font-medium text-fg-3">
              ยังไม่มีบัญชี?{' '}
              <Link
                href="/signup"
                className="text-accent font-bold hover:underline ml-1"
              >
                สมัครสมาชิก
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
