import * as THREE from 'three';

export const ZONES = [
  {
    id: 'stadium',
    skyTop: new THREE.Color('#0c4a6e'),
    skyMid: new THREE.Color('#0284c7'),
    skyBot: new THREE.Color('#fde68a'),
    fog: new THREE.Color('#7dd3fc'),
    tileA: new THREE.Color('#cbd5e1'),
    tileB: new THREE.Color('#94a3b8'),
    railA: new THREE.Color('#fbbf24'),
    railB: new THREE.Color('#06b6d4'),
    arch: new THREE.Color('#f59e0b'),
    accent: '#fbbf24',
  },
  {
    id: 'temple',
    skyTop: new THREE.Color('#431407'),
    skyMid: new THREE.Color('#c2410c'),
    skyBot: new THREE.Color('#fed7aa'),
    fog: new THREE.Color('#fdba74'),
    tileA: new THREE.Color('#fde68a'),
    tileB: new THREE.Color('#d97706'),
    railA: new THREE.Color('#f59e0b'),
    railB: new THREE.Color('#14b8a6'),
    arch: new THREE.Color('#fbbf24'),
    accent: '#f97316',
  },
  {
    id: 'metro',
    skyTop: new THREE.Color('#0f172a'),
    skyMid: new THREE.Color('#312e81'),
    skyBot: new THREE.Color('#67e8f9'),
    fog: new THREE.Color('#38bdf8'),
    tileA: new THREE.Color('#94a3b8'),
    tileB: new THREE.Color('#64748b'),
    railA: new THREE.Color('#22d3ee'),
    railB: new THREE.Color('#ec4899'),
    arch: new THREE.Color('#22d3ee'),
    accent: '#22d3ee',
  },
  {
    id: 'crown',
    skyTop: new THREE.Color('#1e1b4b'),
    skyMid: new THREE.Color('#b91c1c'),
    skyBot: new THREE.Color('#fde047'),
    fog: new THREE.Color('#fca5a5'),
    tileA: new THREE.Color('#fef3c7'),
    tileB: new THREE.Color('#eab308'),
    railA: new THREE.Color('#fbbf24'),
    railB: new THREE.Color('#ef4444'),
    arch: new THREE.Color('#fbbf24'),
    accent: '#fbbf24',
  },
];

const OVERRIDE_MAP = {
  foundry: 0,
  skyline: 1,
  storm: 2,
  orbital: 3,
};

function smoothstep(a, b, x) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

export function getZoneState(meters, themeOverride = 'auto', totalMeters = 100) {
  if (themeOverride && themeOverride !== 'auto' && OVERRIDE_MAP[themeOverride] !== undefined) {
    const idx = OVERRIDE_MAP[themeOverride];
    return { idx, nextIdx: idx, blend: 0, zone: ZONES[idx], nextZone: ZONES[idx] };
  }
  const norm = Math.max(0, Math.min(100, (meters / Math.max(50, totalMeters)) * 100));
  let idx = 0;
  let nextIdx = 0;
  let blend = 0;
  if (norm < 25) {
    idx = 0;
    nextIdx = 1;
    blend = smoothstep(20, 25, norm);
  } else if (norm < 50) {
    idx = 1;
    nextIdx = 2;
    blend = smoothstep(45, 50, norm);
  } else if (norm < 75) {
    idx = 2;
    nextIdx = 3;
    blend = smoothstep(70, 75, norm);
  } else {
    idx = 3;
    nextIdx = 3;
    blend = 0;
  }
  return { idx, nextIdx, blend, zone: ZONES[idx], nextZone: ZONES[nextIdx] };
}

export function createSkyDome() {
  const geo = new THREE.SphereGeometry(420, 32, 24);
  const uniforms = {
    uTopColor: { value: ZONES[0].skyTop.clone() },
    uMidColor: { value: ZONES[0].skyMid.clone() },
    uBotColor: { value: ZONES[0].skyBot.clone() },
    uSunDir: { value: new THREE.Vector3(0.35, 0.42, -0.84).normalize() },
  };
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms,
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uBotColor;
      uniform vec3 uSunDir;
      varying vec3 vDir;
      void main() {
        float h = clamp(vDir.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 col = mix(uBotColor, uMidColor, smoothstep(0.38, 0.58, h));
        col = mix(col, uTopColor, smoothstep(0.58, 0.92, h));
        float sunDot = max(dot(normalize(vDir), uSunDir), 0.0);
        col += vec3(1.0, 0.95, 0.78) * pow(sunDot, 22.0) * 0.55;
        col += vec3(1.0, 0.98, 0.88) * smoothstep(0.994, 0.9985, sunDot) * 1.25;
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  return { mesh, uniforms };
}
