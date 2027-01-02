import { LEGAL } from '@/lib/legal';

/** Said wherever the makers' own example pictures are shown. */
export function PictureRights({ className = '' }: { className?: string }) {
  return (
    <p className={`text-[14px] leading-[1.7] text-fg-3 ${className}`}>
      ภาพตัวอย่างเป็นของผู้ทำเครื่องมือแต่ละตัว แสดงพร้อมเครดิต ถ้าคุณเป็นเจ้าของและอยากให้เอาออก เขียนมาที่{' '}
      <a href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</a>
    </p>
  );
}
