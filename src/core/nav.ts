// Проходы цеха: кратчайший путь по узлам layout.ts.
import { LINKS, NODES } from './layout';
export type P2 = [number, number];
const near = (p: P2) => Object.keys(NODES).reduce((a, b) => (dist(NODES[b], p) < dist(NODES[a], p) ? b : a));
const dist = (a: P2, b: P2) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export function route(from: string, to: string): string[] {
  const D: Record<string, number> = { [from]: 0 },
    prev: Record<string, string> = {},
    open = new Set([from]),
    done = new Set<string>();
  while (open.size) {
    const u = [...open].reduce((a, b) => (D[b] < D[a] ? b : a));
    if (u === to) break;
    open.delete(u);
    done.add(u);
    for (const [a, b] of LINKS) {
      const v = a === u ? b : b === u ? a : '';
      if (!v || done.has(v)) continue;
      const d = D[u] + dist(NODES[u], NODES[v]);
      if (d < (D[v] ?? Infinity)) {
        D[v] = d;
        prev[v] = u;
        open.add(v);
      }
    }
  }
  const out = [to];
  while (out[0] !== from && prev[out[0]]) out.unshift(prev[out[0]]);
  return out;
}
/** Путь из точки в точку; узлы можно задать, иначе берутся ближайшие. */
export function path(a: P2, b: P2, na?: string, nb?: string): P2[] {
  if (dist(a, b) < 0.05) return [];
  const A = na ?? near(a),
    B = nb ?? near(b);
  return A === B && dist(a, b) < 1.2 ? [b] : [...route(A, B).map(n => NODES[n] as P2), b];
}
