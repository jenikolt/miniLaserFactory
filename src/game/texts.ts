// Реплики и тексты шагов. Ведёт гейм-дизайнер. Подсказки оператора по месту и делу.
import type { StationId } from '../core/layout';
/** Что скажет оператор, если его коснуться: по шагу смены. */
export const HINTS: Record<string, string[]> = {};
/** Шаги смены: название, где выполняется, одна строка «зачем». */
export const STEPS = [
  { id: 'order', name: 'Заказ', at: 'office' as StationId, why: 'Прочитать заявку и чертёж' },
  { id: 'cam', name: 'Раскрой', at: 'office' as StationId, why: 'Разложить детали на листе и задать порядок реза' },
  { id: 'start', name: 'Запуск', at: 'utility' as StationId, why: 'Включить оборудование в правильном порядке' },
  { id: 'head', name: 'Голова', at: 'service' as StationId, why: 'Сопло, защитное стекло, центровка луча' },
  { id: 'load', name: 'Металл', at: 'storage' as StationId, why: 'Найти нужный лист и положить на стол' },
  { id: 'trial', name: 'Проба', at: 'console' as StationId, why: 'Подобрать режим на обрезке' },
  { id: 'cut', name: 'Рез', at: 'machine' as StationId, why: 'Вырезать детали и следить за процессом' },
  { id: 'unload', name: 'Разборка', at: 'sort' as StationId, why: 'Выбить детали из каркаса' },
  { id: 'check', name: 'Контроль', at: 'qc' as StationId, why: 'Снять грат и измерить размер' },
  { id: 'ship', name: 'Отгрузка', at: 'ship' as StationId, why: 'Упаковать и отправить заказчику' },
] as const;
export type StepId = (typeof STEPS)[number]['id'];
