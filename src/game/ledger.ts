// Учёт заказа: журнал происшествий листа, потери, скидки, итог и отказ. Чистые функции: каждая меняет запись целиком, сохраняет её вызывающий.
import { bill, SIZE_LOSS } from './economy';
import { incident, incidents } from './incidents';
import { stars } from './sim';
import type { BillLine, CamReport, Incident } from './schema';
import type { Job, Run, Save } from './state';
/** Записать потерю. Одинаковые складываются в одну строку калькуляции. */
export function charge(run: Run, name: string, sum: number) {
  const e = run.extra.find(l => l.name === name);
  e ? (e.sum -= sum) : run.extra.push({ name, sum: -sum });
}
/** Программа пошла по новому листу: набор остановок назначается один раз и до конца листа не меняется. */
export function beginJob(save: Save): Job {
  const r = save.run!;
  return (r.job ??= {
    seed: save.done + 1,
    stops: incidents(r.order, r.cam, r.set, save.head, r.trial!, save.done + 1).map(i => ({ id: i.id, at: i.at })),
  });
}
/** Остановки, которые ещё впереди. */
export const pending = (job: Job): Incident[] => job.stops.filter(s => !s.choice).map(s => incident(s.id, s.at, job.seed));
/** С какой доли программы продолжать: место последнего решения. До первого решения лист начинают сначала. */
export const resumeAt = (job: Job | null) => Math.max(0, ...(job?.stops ?? []).filter(s => s.choice).map(s => s.at));
/** Ответ на происшествие вместе со всеми последствиями. Второй раз тот же ответ ничего не меняет. */
export function answer(save: Save, id: Incident['id'], key: string): boolean {
  const run = save.run,
    stop = run?.job?.stops.find(s => s.id === id && !s.choice);
  if (!run || !stop) return false;
  const i = incident(id, stop.at, run.job!.seed),
    c = i.choices.find(q => q.key === key);
  if (!c) return false;
  stop.choice = key;
  run.loss += c.score ?? 0;
  if (c.cost) charge(run, i.title, c.cost);
  if (c.good && id === 'glass') save.head.glass = 0;
  return true;
}
/** Лист в брак: следующий рез — новая попытка со своим журналом. Общие потери заказа остаются. */
export function scrapSheet(run: Run, price: number) {
  charge(run, 'Лист в брак', price);
  run.job = run.misfit = null;
  run.accepted = false;
}
/** Уже потраченное по заказу, ₽ (неотрицательное). */
export const spent = (run: Run) => -run.extra.reduce((s, l) => s + l.sum, 0);
/** Касса не уходит ниже нуля. */
export const settleCash = (cash: number, sum: number) => Math.max(0, cash + sum);
/** Отказ от заказа: потраченное списывается, оплаты и звёзд нет. */
export function cancelOrder(save: Save) {
  if (!save.run) return;
  save.cash = settleCash(save.cash, -spent(save.run));
  save.run = null;
}
/** Итог заказа. Размер вне допуска оплачивается отдельной скидкой и на оценку кромки в деньгах не влияет. */
export function invoice(run: Run, report: CamReport): { score: number; stars: number; lines: BillLine[]; total: number } {
  const { order, cam, set, extra, misfit } = run,
    edge = Math.max(0, run.trial!.score - run.loss),
    score = Math.max(0, edge - (misfit === null ? 0 : SIZE_LOSS));
  return {
    score,
    // хуже, чем просили, стоит звезды
    stars: Math.max(0, stars(score) - (score < order.edge ? 1 : 0)),
    ...bill(order, cam, report, set, { ...run.trial!, score: edge }, extra, misfit),
  };
}
