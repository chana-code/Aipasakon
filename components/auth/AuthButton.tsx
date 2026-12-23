'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import type { User } from '@supabase/supabase-js';
import { useRouter } from 'next/navigation';

export function AuthButton() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const supabase = createClient();

      supabase.auth.getUser().then(({ data }) => {
        setUser(data.user);
        setLoading(false);
      }).catch(() => setLoading(false));

      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user ?? null);
        setLoading(false);
      });

      return () => subscription.unsubscribe();
    } catch {
      setLoading(false);
    }
  }, []);

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  }

  const pill =
    'inline-flex h-9 items-center rounded-full px-4 text-[14px] font-semibold whitespace-nowrap no-underline transition-colors';

  if (loading) {
    return <span className="inline-block h-9 w-[104px]" />;
  }

  if (user) {
    return (
      <div className="flex items-center gap-2">
        <Link href="/learn" className={`${pill} bg-accent text-on-accent hover:bg-accent-hover`}>
          แดชบอร์ด
        </Link>
        <button
          onClick={handleLogout}
          className={`${pill} cursor-pointer border border-line-strong text-fg-2 hover:border-fg-3 hover:text-fg`}
        >
          ออกจากระบบ
        </button>
      </div>
    );
  }

  return (
    <Link href="/login" className={`${pill} bg-fg text-ink hover:bg-accent`}>
      เข้าสู่ระบบ
    </Link>
  );
}
