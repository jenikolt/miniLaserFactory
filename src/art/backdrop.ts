// Фон: стол, на котором стоит макет, и мягкий свет студии вокруг. Стол без края: у горизонта он растворяется в фоне.
import * as THREE from 'three';
import type { Ctx } from '../core/types';
import { HALL } from '../core/layout';
import { artUniform } from './shared';
const HEAD = /* glsl */ `
uniform vec4 uArt[ ${artUniform.value.length} ];
float hash( vec2 p ) { vec3 q = fract( vec3( p.xyx ) * 0.1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
/* цвет по высоте взгляда: 0 — стол, 1 — верх */
vec3 backdrop( float h ) {
  float n = uArt[ 0 ].x, s = uArt[ 0 ].z;
  vec3 day = mix( vec3( 0.52, 0.60, 0.53 ), vec3( 0.74, 0.80, 0.74 ), smoothstep( -0.7, 0.25, h ) );
  vec3 ngt = mix( vec3( 0.0150, 0.0235, 0.0290 ), vec3( 0.026, 0.040, 0.054 ), smoothstep( -0.6, 0.3, h ) );
  vec3 mus = mix( vec3( 0.0045, 0.0055, 0.0062 ), vec3( 0.013, 0.017, 0.019 ), smoothstep( -0.5, 0.2, h ) );
  return mix( mix( day, ngt, n ), mus, s );
}`;
export function createBackdrop(ctx: Ctx) {
  const uniforms = { uArt: artUniform },
    sky = new THREE.Mesh(
      new THREE.SphereGeometry(1, 24, 16),
      new THREE.ShaderMaterial({
        name: 'фон',
        side: THREE.BackSide,
        depthWrite: false,
        depthTest: false,
        uniforms,
        vertexShader:
          'varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * vec4( mat3( viewMatrix ) * position, 1.0 ); }',
        fragmentShader: `${HEAD}
varying vec3 d;
void main() {
  gl_FragColor = vec4( backdrop( normalize( d ).y ) + ( hash( gl_FragCoord.xy ) - 0.5 ) * 0.004, 1.0 );
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
      }),
    );
  sky.frustumCulled = false;
  sky.renderOrder = -100;
  sky.raycast = () => {};
  ctx.scene.add(sky);
  ctx.scene.background = null;
  // стол с тенью от подставки
  const x0 = HALL.x0 - 0.55,
    x1 = HALL.x1 + 0.55,
    z1 = HALL.z1 + 0.55;
  const table = new THREE.Mesh(
    new THREE.PlaneGeometry(320, 320).rotateX(-Math.PI / 2),
    new THREE.ShaderMaterial({
      name: 'стол',
      uniforms,
      vertexShader:
        'varying vec3 p; void main() { p = ( modelMatrix * vec4( position, 1.0 ) ).xyz; gl_Position = projectionMatrix * viewMatrix * vec4( p, 1.0 ); }',
      fragmentShader: `${HEAD}
varying vec3 p;
float box( vec2 q, vec4 b ) { vec2 c = ( b.xy + b.zw ) * 0.5, h = ( b.zw - b.xy ) * 0.5, d = abs( q - c ) - h; return length( max( d, 0.0 ) ) + min( max( d.x, d.y ), 0.0 ); }
void main() {
  vec3 v = normalize( p - cameraPosition ); float n = uArt[ 0 ].x;
  vec3 c = backdrop( v.y );
  vec4 b = vec4( ${x0.toFixed(2)}, ${HALL.z0.toFixed(2)}, ${x1.toFixed(2)}, ${z1.toFixed(2)} );
  float d = box( p.xz, b ), far = (1.0 - smoothstep( 14.0, 60.0, length( p.xz ) ));
  /* свет студии лежит пятном, у подставки — плотная тень, правее — мягкая от всего макета */
  float near = exp( -max( d, 0.0 ) * 2.6 ) * 0.52 + exp( -max( d, 0.0 ) * 0.42 ) * 0.30;
  float shade = 1.0 - smoothstep( -1.5, 3.2, box( p.xz - vec2( 2.6, 1.3 ), b ) );
  float pool = (1.0 - smoothstep( 4.0, 40.0, length( p.xz - vec2( -4.0, 6.0 ) ) ));
  c *= mix( 1.0, ( 1.0 + 0.10 * pool ) * ( 1.0 - near ) * ( 1.0 - 0.16 * shade * ( 1.0 - n ) ), far );
  c += vec3( 0.026, 0.017, 0.009 ) * n * far * exp( -max( d, 0.0 ) * 0.5 ) * uArt[ 0 ].x;
  gl_FragColor = vec4( c + ( hash( gl_FragCoord.xy ) - 0.5 ) * 0.004, 1.0 );
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
    }),
  );
  table.position.set(0, -0.63, 0);
  table.renderOrder = -99;
  table.raycast = () => {};
  ctx.group('hall').add(table);
}
