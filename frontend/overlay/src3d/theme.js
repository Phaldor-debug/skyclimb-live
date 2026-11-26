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
    sunColor: '#fff4e0',
    sunIntensity: 2.5,
    sunElevDeg: 48,
    hemiSky: '#e0f2fe',
    hemiGround: '#64748b',
    hemiIntensity: 0.65,
    rimColor: '#9fd8ff',
    rimIntensity: 1.25,
    fogDensity: 0.0017,
    exposure: 1.0,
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
    sunColor: '#ffd2a1',
    sunIntensity: 2.2,
    sunElevDeg: 28,
    hemiSky: '#ffc58a',
    hemiGround: '#5b3a1e',
    hemiIntensity: 0.62,
    rimColor: '#ffb36b',
    rimIntensity: 1.05,
    fogDensity: 0.0021,
    exposure: 1.02,
  },
  {
    id: 'metro',
    skyTop: new THREE.Color('#0f172a'),
    skyMid: new THREE.Color('#312e81'),
    skyBot: new THREE.Color('#38bdf8'),
    fog: new THREE.Color('#1e293b'),
    tileA: new THREE.Color('#94a3b8'),
    tileB: new THREE.Color('#64748b'),
    railA: new THREE.Color('#22d3ee'),
    railB: new THREE.Color('#ec4899'),
    arch: new THREE.Color('#22d3ee'),
    accent: '#22d3ee',
    sunColor: '#b9c8ff',
    sunIntensity: 1.15,
    sunElevDeg: 34,
    hemiSky: '#3b3f8f',
    hemiGround: '#0b1020',
    hemiIntensity: 0.7,
    rimColor: '#ff4fd8',
    rimIntensity: 1.4,
    fogDensity: 0.0015,
    exposure: 1.1,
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
    sunColor: '#ffe08a',
    sunIntensity: 2.55,
    sunElevDeg: 38,
    hemiSky: '#fde68a',
    hemiGround: '#1e1b4b',
    hemiIntensity: 0.68,
    rimColor: '#fbbf24',
    rimIntensity: 1.45,
    fogDensity: 0.0018,
    exposure: 1.04,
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

export function getZoneState(meters, themeOverride = 'auto', totalMeters = 450) {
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

export function buildEnvScene(zone) {
  const envScene = new THREE.Scene();
  const sphereGeo = new THREE.SphereGeometry(24, 16, 12);
  const sphereMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: {
      uTop: { value: zone.skyTop.clone() },
      uMid: { value: zone.skyMid.clone() },
      uBot: { value: zone.skyBot.clone() },
    },
    vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uBot; varying vec3 vD;
      void main(){
        float h = clamp(vD.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 col = mix(uBot, uMid, smoothstep(0.32, 0.58, h));
        col = mix(col, uTop, smoothstep(0.58, 0.94, h));
        gl_FragColor = vec4(col * 1.15, 1.0);
      }
    `,
  });
  envScene.add(new THREE.Mesh(sphereGeo, sphereMat));

  // Emissive solar reflector + twin stadium light panels for crisp outdoor metallic highlights
  const sunDisc = new THREE.Mesh(
    new THREE.SphereGeometry(2.2, 8, 8),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(zone.sunColor).multiplyScalar(6.5) })
  );
  sunDisc.position.set(8, 12, -12);
  envScene.add(sunDisc);

  const panelGeo = new THREE.PlaneGeometry(8, 2.5);
  const panelMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(zone.rimColor || '#ffffff').multiplyScalar(2.4),
    side: THREE.DoubleSide,
  });
  const pL = new THREE.Mesh(panelGeo, panelMat);
  pL.position.set(-14, 7, 2);
  pL.lookAt(0, 0, 0);
  const pR = new THREE.Mesh(panelGeo, panelMat);
  pR.position.set(14, 7, 2);
  pR.lookAt(0, 0, 0);
  envScene.add(pL, pR);

  return envScene;
}

export function createSkyDome() {
  const geo = new THREE.SphereGeometry(460, 32, 24);
  const uniforms = {
    uTopColor: { value: ZONES[0].skyTop.clone() },
    uMidColor: { value: ZONES[0].skyMid.clone() },
    uBotColor: { value: ZONES[0].skyBot.clone() },
    uSunDir: { value: new THREE.Vector3(0.32, 0.44, -0.84).normalize() },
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
        vec3 col = mix(uBotColor, uMidColor, smoothstep(0.38, 0.62, h));
        col = mix(col, uTopColor, smoothstep(0.62, 0.94, h));
        float sunAmt = max(dot(normalize(vDir), normalize(uSunDir)), 0.0);
        col += vec3(1.0, 0.92, 0.72) * pow(sunAmt, 42.0) * 0.55;
        col += vec3(1.0, 0.85, 0.62) * pow(sunAmt, 6.0) * 0.14;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  return { mesh, uniforms };
}
