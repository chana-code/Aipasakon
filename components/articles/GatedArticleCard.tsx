import Link from 'next/link';
import { Lock } from 'lucide-react';
import type { GatedArticle } from '@/lib/content/gated-articles';

export function GatedArticleCard({ article }: { article: GatedArticle }) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className="block rounded-[14px] bg-card p-5 no-underline transition-colors hover:bg-sunk"
    >
      <div className="flex items-start gap-3">
        <span aria-label="ล็อก" className="mt-0.5 text-fg-3">
          <Lock size={18} />
        </span>
        <div className="min-w-0">
          <h3 className="font-semibold text-fg">{article.title}</h3>
          {article.summary && (
            <p className="text-sm text-fg-2 mt-1">{article.summary}</p>
          )}
          <span className="text-xs text-accent mt-2 inline-block">
            เข้าสู่ระบบเพื่ออ่าน
          </span>
        </div>
      </div>
    </Link>
  );
}
