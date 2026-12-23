import { FEATURES, PLAN_LABEL, type FeatureKey } from '@/lib/content/claude-features';

/** Which part of Claude does the job, and whether the free plan has it. */
export function PlanBadge({ feature }: { feature: FeatureKey }) {
  const { label, plan } = FEATURES[feature];
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] leading-[1.5]">
      <span className="rounded-full bg-sunk px-2.5 py-0.5 font-medium text-fg">{label}</span>
      <span className={plan === 'free' ? 'font-semibold text-accent' : 'text-fg-3'}>{PLAN_LABEL[plan]}</span>
    </span>
  );
}
