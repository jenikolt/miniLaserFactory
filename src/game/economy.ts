import type { BillLine, Cam, CamReport, CutResult, CutSet, Order } from './schema';
/** Калькуляция заказа: оплата, металл, газ, электричество, расходники, потери. extra — потери от происшествий и повторных проб, ₽. */
export function bill(
  o: Order,
  _cam: Cam,
  _r: CamReport,
  _set: CutSet,
  res: CutResult,
  extra: BillLine[] = [],
): { lines: BillLine[]; total: number } {
  const lines: BillLine[] = [{ name: 'Оплата заказа', sum: Math.round((o.pay * (0.4 + (0.6 * res.score) / 100)) / 10) * 10 }, ...extra];
  return { lines, total: lines.reduce((s, l) => s + l.sum, 0) };
}
