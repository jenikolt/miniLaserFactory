// Общие величины света: один массив vec4 на все материалы и фон. Меняет lights.ts раз в кадр, шейдеры читают.
import * as THREE from 'three';
/** Вектор, который не копируется при клонировании униформ: все материалы смотрят на одну ячейку. */
class Cell extends THREE.Vector4 {
  override clone(): this {
    return this;
  }
}
/** Сколько потолочных светильников освещают цех. */
export const LAMPS = 8;
export const ART = Array.from({ length: 9 + LAMPS }, () => new Cell());
/** ENV: ночь, питание, музей, время. ARC: место, сила. TINT: цвет дуги, 1 — дуга в цехе (за стеклом станка).
 * FILL: направление заполняющего света, сила; FCOL: его цвет, яркость ламп здания. POOL: пятно света в музее: x, y, z, радиус.
 * RIM, RCOL: контровой свет. AMB: цвет света от стен. LAMP: место лампы, сила. */
export const A = { ENV: 0, ARC: 1, TINT: 2, FILL: 3, FCOL: 4, POOL: 5, RIM: 6, RCOL: 7, WARM: 8, LAMP: 9 } as const;
export const artUniform = { value: ART };
/** Текстура, которую не клонируют вместе с униформами. */
export function sharedTexture(t: THREE.Texture | null) {
  if (t) {
    t.clone = () => t as any;
    t.colorSpace = THREE.NoColorSpace;
    t.minFilter = THREE.LinearMipmapLinearFilter;
  }
  return t;
}
