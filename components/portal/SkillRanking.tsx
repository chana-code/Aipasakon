import Link from 'next/link';
import { Star } from 'lucide-react';
import type { Skill } from '@/lib/content/skills';
import { formatStars } from '@/lib/content/github-stars';

/** Numbered because it really is a ranking: position comes from the GitHub star count. */
export function SkillRanking({ skills }: { skills: { skill: Skill; stars: number }[] }) {
  return (
    <ol className="grid gap-x-8 md:grid-cols-2">
      {skills.map(({ skill, stars }, i) => (
        <li key={skill.slug} className="border-b border-line">
          <Link href={`/skills/${skill.slug}`} className="group grid grid-cols-[36px_1fr_auto] items-start gap-3 py-4 no-underline md:grid-cols-[48px_1fr_auto]">
            <span className="text-[30px] leading-[1.1] font-extrabold text-accent tabular-nums md:text-[36px]">{i + 1}</span>
            <span className="min-w-0">
              <span className="block text-[17px] leading-[1.45] font-semibold text-fg transition-colors group-hover:text-accent">{skill.name}</span>
              <span className="mt-0.5 line-clamp-2 text-[14px] leading-[1.65] text-fg-2">{skill.tagline}</span>
            </span>
            <span className="mt-1 inline-flex items-center gap-1 text-[14px] font-medium text-fg-3 tabular-nums">
              <Star size={14} fill="currentColor" className="text-mark" aria-hidden />
              {formatStars(stars)}
              <span className="sr-only">ดาวบน GitHub</span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
