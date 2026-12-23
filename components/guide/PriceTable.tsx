import { bahtLabel, loadPrices } from '@/lib/content/prices';
import { formatPostDate } from '@/lib/content/blog';

/** Plans of one vendor, or of all of them. Numbers live in content/ai-prices.json. */
export async function PriceTable({ vendor }: { vendor?: string }) {
  const { rate, vendors } = await loadPrices();
  const shown = vendor ? vendors.filter(v => v.id === vendor) : vendors;
  if (shown.length === 0) throw new Error(`PriceTable: no vendor "${vendor}" in content/ai-prices.json`);
  const estimated = shown.some(v => v.plans.some(p => p.thb == null && !!p.usd));

  return (
    <div className="my-6">
      <table className="price-table">
        <thead>
          <tr>
            <th scope="col">แพ็กเกจ</th>
            <th scope="col">ต่อเดือน</th>
            <th scope="col">ได้อะไร</th>
          </tr>
        </thead>
        {shown.map(v => (
          <tbody key={v.id}>
            {!vendor && (
              <tr className="price-group">
                <th scope="rowgroup" colSpan={3}>{v.name}</th>
              </tr>
            )}
            {v.plans.map(p => (
              <tr key={p.name}>
                <td className="font-semibold text-fg">{p.name}</td>
                <td className="tabular-nums whitespace-nowrap">
                  <span className="font-semibold text-fg">{bahtLabel(p, rate.thb)}</span>
                  {!!p.usd && <span className="ml-1.5 text-[13px] text-fg-3 sm:ml-0 sm:block">${p.usd}</span>}
                </td>
                <td>
                  {p.gets}
                  {p.note && <span className="block text-[13px] text-fg-3">{p.note}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
      <p className="mt-2 text-[13px] leading-[1.7] text-fg-3">
        ตรวจราคาเมื่อ {formatPostDate(shown.map(v => v.checked).sort()[0]!)} จาก{' '}
        {shown.map((v, i) => (
          <span key={v.id}>
            {i > 0 && ', '}
            <a href={v.source} target="_blank" rel="noopener noreferrer">หน้าราคาของ {v.name}</a>
          </span>
        ))}
        {estimated && ` ราคาที่ขึ้นต้นว่า "ราว" แปลงจากดอลลาร์ที่ ${rate.thb.toFixed(2)} บาท ยอดที่ธนาคารเรียกเก็บจริงอาจต่างไปเล็กน้อย`}
      </p>
    </div>
  );
}
