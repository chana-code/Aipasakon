import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthForm } from '@/components/auth/AuthForm';

export const metadata: Metadata = {
  title: 'สมัครสมาชิก',
  description: 'สมัครสมาชิก AI ภาษาคน ฟรี — เก็บที่คั่น ติดตามความคืบหน้า และอ่านต่อได้ทุกอุปกรณ์',
  robots: { index: false, follow: true },
};

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const redirectTo = next ?? '/learn';

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-12">
      {/* Card */}
      <div className="w-full max-w-[480px]">
        <div className="rounded-[20px] bg-card p-6 md:p-10">
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="text-[28px] leading-[1.3] font-semibold text-fg mb-3">
              สมัครสมาชิก
            </h1>
            <p className="text-[14px] font-medium text-fg-2 leading-relaxed px-4">
              ฟรี — เก็บที่คั่น ติดตามความคืบหน้า และอ่านต่อได้ทุกอุปกรณ์
            </p>
          </div>

          {/* Auth form (Google + divider + email/password + submit) */}
          <AuthForm mode="signup" redirectTo={redirectTo} />

          {/* Footer link */}
          <div className="mt-8 text-center">
            <p className="text-[14px] font-medium text-fg-3">
              มีบัญชีอยู่แล้ว?{' '}
              <Link
                href="/login"
                className="text-accent font-bold hover:underline underline-offset-4 ml-1 transition-all"
              >
                เข้าสู่ระบบ
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
