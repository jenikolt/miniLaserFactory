// Коммуникации: рубильник, вентилятор чиллера, лампы, стрелки манометров. Корни моделей ставит декоратор.
import * as THREE from 'three';
import { damp, ease, lerp } from '../core/anim';
import type { Ctx, Entities } from '../core/types';
import type { GasId } from '../game/schema';
import { Track, dyn, lamp, paint, v3 } from './kit';
import { AT } from '../core/layout';
type Key = 'source' | 'chiller' | 'cabinet' | 'filter' | 'oxygen' | 'nitrogen' | 'compressor';
interface Needle {
  o: THREE.Object3D;
  a0: number;
  to: number;
  k: number;
}
export class Utility implements Pick<Entities, 'utility'> {
  private shop: Partial<Record<Key, THREE.Object3D>>;
  private lever: THREE.Object3D | null;
  private leverA = 0;
  private leverK = 0;
  private turning = false;
  private tr = new Track();
  private fan: THREE.Object3D | null;
  private fanV = 0;
  private state = { chiller: false, filter: false, source: false };
  private needles: Partial<Record<'oxygen' | 'nitrogen' | 'filter', Needle>> = {};
  private valves: { o: THREE.Object3D; to: number; key: string }[] = [];
  private led = lamp(0x3fe08a);
  constructor(private ctx: Ctx) {
    this.shop = (ctx.scene.userData.shop ?? {}) as typeof this.shop;
    const get = (k: Key, n: string) => {
      const o = this.shop[k]?.getObjectByName(n) ?? null;
      return o ? dyn(o) : null;
    };
    this.lever = get('cabinet', 'breaker');
    this.leverA = this.lever?.rotation.z ?? 0;
    this.fan = get('chiller', 'fan');
    const s = get('source', 'led');
    if (s) paint(s, this.led, n => n.startsWith('glow') || n === '');
    for (const [k, n] of [
      ['oxygen', 'needle'],
      ['nitrogen', 'needle'],
      ['filter', 'gauge'],
    ] as ['oxygen' | 'nitrogen' | 'filter', string][]) {
      const o = get(k, n);
      if (o) this.needles[k] = { o, a0: o.rotation.z, to: 0, k: 0 };
    }
    for (const k of ['oxygen', 'nitrogen'] as const) {
      const o = get(k, 'valve');
      if (o) this.valves.push({ o, to: 0, key: k });
    }
  }
  utility: Entities['utility'] = {
    breaker: async on => {
      const live = this.tr.begin(),
        a = this.leverK,
        b = on ? 1 : 0;
      if (Math.abs(a - b) < 0.01) return;
      this.turning = true;
      const pos = v3([AT.cabinet[0], 1.2, AT.cabinet[2]]);
      // тугая рукоять: сопротивляется, потом щёлкает
      await this.tr.run(
        live,
        0.55,
        k => (this.leverK = lerp(a, b, k)),
        k => (k < 0.7 ? (k / 0.7) ** 2 * 0.45 : 0.45 + ease.back((k - 0.7) / 0.3) * 0.55),
      );
      if (!live()) return;
      this.ctx.audio.play('breaker', { pos });
      // игра включает питание сразу после ответа, до следующего кадра
      this.turning = false;
    },
    chiller: on => {
      this.state.chiller = on;
      this.ctx.audio.loop('chiller', on ? 0.6 : 0);
    },
    filter: on => {
      this.state.filter = on;
      if (this.needles.filter) this.needles.filter.to = on ? 0.62 : 0;
      this.ctx.audio.loop('filter', on ? 0.6 : 0);
    },
    source: on => void (this.state.source = on),
    gas: (g: GasId | null, bar = 10) => {
      const o = this.needles.oxygen,
        n = this.needles.nitrogen;
      if (o) o.to = g === 'o2' ? Math.min(1, bar / 6) : 0;
      if (n) n.to = g === 'n2' ? Math.min(1, bar / 25) : 0;
      for (const v of this.valves) v.to = (v.key === 'oxygen' && g === 'o2') || (v.key === 'nitrogen' && g === 'n2') ? 1 : 0;
    },
  };
  update(dt: number, t: number, hidden = false) {
    const P = this.ctx.env.power;
    // вне поворота рукоять показывает, есть ли питание; вертикально — включено
    if (!this.turning) this.leverK = this.ctx.env.powerTo > 0.3 ? 1 : 0;
    if (this.lever) this.lever.rotation.z = this.leverA - (1 - this.leverK) * 1.57;
    if (this.fan) {
      this.fanV = damp(this.fanV, this.state.chiller && P > 0.3 ? 13 : 0, 1.1, dt);
      if (this.fanV > 0.02 && !hidden) this.fan.rotation.y += this.fanV * dt;
    }
    this.led.emissiveIntensity = damp(this.led.emissiveIntensity, this.state.source ? P * (1.7 + 0.5 * Math.sin(t * 2.2)) : 0, 6, dt);
    for (const k in this.needles) {
      const n = this.needles[k as keyof typeof this.needles]!;
      n.k = damp(n.k, n.to, 3.5, dt);
      const q = n.k + (n.to > 0 ? Math.sin(t * 17) * 0.006 : 0);
      n.o.rotation.z = n.a0 - q * 4.71;
    }
    for (const v of this.valves) {
      const a = v.to * 2.6;
      if (Math.abs(v.o.rotation.z - a) > 1e-3) v.o.rotation.z = damp(v.o.rotation.z, a, 4, dt);
    }
  }
}
