import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { curvifyMaterial, makeCurvedDepthMaterial } from './curvedWorld.js';

export const rigUniforms = {
  uTime: { value: 0 },
};

function prepPart(rawGeo, partId, matId, { pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1] } = {}) {
  const g = rawGeo.index ? rawGeo.toNonIndexed() : rawGeo.clone();
  if (scale[0] !== 1 || scale[1] !== 1 || scale[2] !== 1) g.scale(scale[0], scale[1], scale[2]);
  if (rot[0]) g.rotateX(rot[0]);
  if (rot[1]) g.rotateY(rot[1]);
  if (rot[2]) g.rotateZ(rot[2]);
  if (pos[0] || pos[1] || pos[2]) g.translate(pos[0], pos[1], pos[2]);

  if (g.getAttribute('uv')) g.deleteAttribute('uv');
  if (g.getAttribute('uv1')) g.deleteAttribute('uv1');
  if (g.getAttribute('uv2')) g.deleteAttribute('uv2');
  g.computeVertexNormals();

  const count = g.getAttribute('position').count;
  const partArr = new Float32Array(count);
  const matArr = new Float32Array(count);
  partArr.fill(partId);
  matArr.fill(matId);
  g.setAttribute('aPart', new THREE.BufferAttribute(partArr, 1));
  g.setAttribute('aMat', new THREE.BufferAttribute(matArr, 1));
  return g;
}

function makeShoeGeo(sideSign) {
  const shape = new THREE.Shape();
  shape.moveTo(-0.08, -0.07);
  shape.lineTo(0.1, -0.07);
  shape.lineTo(0.11, 0.01);
  shape.lineTo(0.03, 0.08);
  shape.lineTo(-0.18, 0.09);
  shape.lineTo(-0.22, 0.01);
  shape.lineTo(-0.19, -0.07);
  shape.closePath();

  const shoe = new THREE.ExtrudeGeometry(shape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 1,
    steps: 1,
  });
  shoe.translate(0, 0, -0.07);
  // Rotate profile from XY plane so -X becomes forward (-Z) and width along X
  return prepPart(shoe, sideSign > 0 ? 8 : 10, 3, {
    pos: [0.15 * sideSign, 0.09, -0.04],
    rot: [0, -Math.PI * 0.5, 0],
  });
}

function makeChestArmorGeo() {
  const sh = new THREE.Shape();
  sh.moveTo(0, 1.07);
  sh.lineTo(0.24, 1.36);
  sh.lineTo(0.15, 1.48);
  sh.lineTo(0, 1.38);
  sh.lineTo(-0.15, 1.48);
  sh.lineTo(-0.24, 1.36);
  sh.closePath();
  const ext = new THREE.ExtrudeGeometry(sh, {
    depth: 0.05,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.018,
    bevelSegments: 1,
  });
  return prepPart(ext, 1, 1, { pos: [0, 0, -0.22] });
}

function makeCrestFinGeo() {
  const sh = new THREE.Shape();
  sh.moveTo(0.04, 1.98);
  sh.lineTo(-0.18, 2.09);
  sh.lineTo(0.14, 2.13);
  sh.lineTo(0.22, 1.96);
  sh.closePath();
  const ext = new THREE.ExtrudeGeometry(sh, {
    depth: 0.032,
    bevelEnabled: false,
  });
  return prepPart(ext, 2, 1, { pos: [-0.016, 0, 0], rot: [0, Math.PI * 0.5, 0] });
}

export function buildRacerLOD0Geometry() {
  const parts = [];

  // aPart 0: Pelvis / athletic shorts
  const pelvisPts = [
    new THREE.Vector2(0.06, 0.85),
    new THREE.Vector2(0.17, 0.88),
    new THREE.Vector2(0.19, 0.94),
    new THREE.Vector2(0.18, 1.02),
    new THREE.Vector2(0.08, 1.03),
  ];
  parts.push(prepPart(new THREE.LatheGeometry(pelvisPts, 10), 0, 4, { scale: [1, 1, 0.78] }));

  // aPart 1: Sculpted V-taper torso + chest plate + shoulders + jetpack
  const torsoPts = [
    new THREE.Vector2(0.15, 1.0),
    new THREE.Vector2(0.19, 1.1),
    new THREE.Vector2(0.26, 1.28),
    new THREE.Vector2(0.29, 1.42),
    new THREE.Vector2(0.22, 1.52),
    new THREE.Vector2(0.09, 1.57),
  ];
  parts.push(prepPart(new THREE.LatheGeometry(torsoPts, 12), 1, 0, { scale: [1, 1, 0.72] }));
  parts.push(makeChestArmorGeo());

  const shGeo = new THREE.SphereGeometry(0.125, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.65);
  parts.push(prepPart(shGeo, 1, 1, { pos: [-0.31, 1.46, 0] }));
  parts.push(prepPart(shGeo, 1, 1, { pos: [0.31, 1.46, 0] }));

  // Jetpack core + twin nozzles on back (+Z)
  parts.push(prepPart(new THREE.BoxGeometry(0.28, 0.34, 0.14), 1, 4, { pos: [0, 1.28, 0.21] }));
  const nozGeo = new THREE.CylinderGeometry(0.052, 0.075, 0.14, 8, 1, false);
  parts.push(prepPart(nozGeo, 1, 1, { pos: [-0.085, 1.09, 0.22], rot: [0.16, 0, 0] }));
  parts.push(prepPart(nozGeo, 1, 1, { pos: [0.085, 1.09, 0.22], rot: [0.16, 0, 0] }));

  // aPart 2: Helmet + sleek curved metallic visor + aerodynamic crest fin
  parts.push(prepPart(new THREE.SphereGeometry(0.23, 12, 8), 2, 1, { pos: [0, 1.79, 0] }));
  const visorGeo = new THREE.SphereGeometry(0.238, 10, 6, Math.PI * 1.15, Math.PI * 0.7, Math.PI * 0.34, Math.PI * 0.28);
  parts.push(prepPart(visorGeo, 2, 2, { pos: [0, 1.79, 0] }));
  parts.push(makeCrestFinGeo());

  // aPart 3/5: Upper Arms L (+1) / R (-1)
  const upArmGeo = new THREE.CapsuleGeometry(0.068, 0.19, 2, 6);
  parts.push(prepPart(upArmGeo, 3, 0, { pos: [0.33, 1.32, 0] }));
  parts.push(prepPart(upArmGeo, 5, 0, { pos: [-0.33, 1.32, 0] }));

  // aPart 4/6: Forearms + Gloves L / R
  const foreGeo = new THREE.CapsuleGeometry(0.06, 0.18, 2, 6);
  const gloveGeo = new THREE.SphereGeometry(0.08, 6, 4);
  parts.push(prepPart(foreGeo, 4, 4, { pos: [0.35, 1.06, 0] }));
  parts.push(prepPart(gloveGeo, 4, 1, { pos: [0.35, 0.91, 0] }));
  parts.push(prepPart(foreGeo, 6, 4, { pos: [-0.35, 1.06, 0] }));
  parts.push(prepPart(gloveGeo, 6, 1, { pos: [-0.35, 0.91, 0] }));

  // aPart 7/9: Thighs L (+1) / R (-1)
  const thighPts = [
    new THREE.Vector2(0.074, 0.50),
    new THREE.Vector2(0.095, 0.68),
    new THREE.Vector2(0.105, 0.88),
  ];
  const thighGeo = new THREE.LatheGeometry(thighPts, 8);
  parts.push(prepPart(thighGeo, 7, 4, { pos: [0.15, 0, 0] }));
  parts.push(prepPart(thighGeo, 9, 4, { pos: [-0.15, 0, 0] }));

  // aPart 8/10: Shins + Sneakers L (+1) / R (-1)
  const shinPts = [
    new THREE.Vector2(0.062, 0.15),
    new THREE.Vector2(0.078, 0.34),
    new THREE.Vector2(0.075, 0.50),
  ];
  const shinGeo = new THREE.LatheGeometry(shinPts, 8);
  parts.push(prepPart(shinGeo, 8, 0, { pos: [0.15, 0, 0] }));
  parts.push(prepPart(shinGeo, 10, 0, { pos: [-0.15, 0, 0] }));
  parts.push(makeShoeGeo(1));
  parts.push(makeShoeGeo(-1));

  const merged = mergeGeometries(parts, false);
  for (let i = 0; i < parts.length; i++) parts[i].dispose();
  return merged;
}

export function buildRacerLOD1ShadowGeometry() {
  const parts = [];
  parts.push(prepPart(new THREE.BoxGeometry(0.46, 0.62, 0.34), 1, 0, { pos: [0, 1.28, 0] }));
  parts.push(prepPart(new THREE.BoxGeometry(0.36, 0.36, 0.36), 2, 1, { pos: [0, 1.79, 0] }));
  const arm = new THREE.BoxGeometry(0.13, 0.52, 0.13);
  parts.push(prepPart(arm, 3, 0, { pos: [0.33, 1.2, 0] }));
  parts.push(prepPart(arm, 5, 0, { pos: [-0.33, 1.2, 0] }));
  const leg = new THREE.BoxGeometry(0.16, 0.44, 0.18);
  parts.push(prepPart(leg, 7, 4, { pos: [0.15, 0.71, 0] }));
  parts.push(prepPart(leg, 9, 4, { pos: [-0.15, 0.71, 0] }));
  parts.push(prepPart(leg, 8, 3, { pos: [0.15, 0.25, -0.02] }));
  parts.push(prepPart(leg, 10, 3, { pos: [-0.15, 0.25, -0.02] }));

  const merged = mergeGeometries(parts, false);
  for (let i = 0; i < parts.length; i++) parts[i].dispose();
  return merged;
}

const RIG_VERTEX_PRELUDE = /* glsl */ `
attribute float aPart;
attribute float aMat;
attribute vec4 iAnim;
attribute vec3 iAccent;
uniform float uRigTime;
varying float vMat;
varying vec3 vAccent;
varying float vBoost;

mat3 rigRotX(float a){ float c = cos(a), s = sin(a); return mat3(1.0,0.0,0.0, 0.0,c,s, 0.0,-s,c); }
mat3 rigRotY(float a){ float c = cos(a), s = sin(a); return mat3(c,0.0,-s, 0.0,1.0,0.0, s,0.0,c); }
void rigAbout(inout mat3 R, inout vec3 T, mat3 M, vec3 c){ R = M * R; T = M * (T - c) + c; }

void evalRacerRig(out mat3 R, out vec3 T){
  R = mat3(1.0);
  T = vec3(0.0);
  float ph = iAnim.x;
  float air = iAnim.y;
  float bst = iAnim.z;
  float tmb = iAnim.w;
  bool isL = (aPart == 3.0 || aPart == 4.0 || aPart == 7.0 || aPart == 8.0);
  float sd = isL ? 1.0 : -1.0;
  float p = ph + (isL ? 0.0 : 3.14159265);
  float flail = sin(uRigTime * 20.0 + aPart * 1.9) * tmb * 0.85;

  if (aPart >= 7.0) {
    float hip = mix(0.65 * sin(p), 0.92, air) + flail * 0.6;
    float sBend = max(0.0, sin(p + 0.55));
    float knee = mix(-0.14 - 1.05 * sBend * sBend, -1.38, air);
    if (aPart == 8.0 || aPart == 10.0) rigAbout(R, T, rigRotX(knee), vec3(0.15 * sd, 0.50, 0.0));
    rigAbout(R, T, rigRotX(hip), vec3(0.15 * sd, 0.92, 0.0));
  } else if (aPart >= 3.0) {
    float sh = mix(-0.78 * sin(p) * (0.72 + 0.28 * bst), 2.2, air * 0.85) + flail;
    float el = 1.25 + 0.2 * sin(p);
    if (aPart == 4.0 || aPart == 6.0) rigAbout(R, T, rigRotX(el), vec3(0.35 * sd, 1.18, 0.0));
    rigAbout(R, T, rigRotX(sh), vec3(0.33 * sd, 1.46, 0.0));
  }

  if (aPart == 2.0) rigAbout(R, T, rigRotY(-0.07 * sin(ph)), vec3(0.0, 1.56, 0.0));
  if (aPart >= 1.0 && aPart <= 6.0) rigAbout(R, T, rigRotY(0.12 * sin(ph)), vec3(0.0, 1.0, 0.0));
  if (aPart != 0.0 && aPart < 7.0) rigAbout(R, T, rigRotX(-(0.16 + 0.24 * bst)), vec3(0.0, 0.92, 0.0));

  float bob = 0.075 * pow(max(0.0, 0.5 - 0.5 * cos(2.0 * ph)), 0.8) * (1.0 - air);
  T.y += bob;
}
`;

function patchRigVertex(shader) {
  shader.uniforms.uRigTime = rigUniforms.uTime;
  let vs = shader.vertexShader.replace('#include <common>', `#include <common>\n${RIG_VERTEX_PRELUDE}`);
  if (vs.includes('#include <beginnormal_vertex>')) {
    vs = vs.replace(
      '#include <beginnormal_vertex>',
      `mat3 rRN; vec3 rTN; evalRacerRig(rRN, rTN);
       vec3 objectNormal = rRN * vec3( normal );`
    );
  }
  vs = vs.replace(
    '#include <begin_vertex>',
    `vMat = aMat; vAccent = iAccent; vBoost = iAnim.z;
     mat3 rR; vec3 rT; evalRacerRig(rR, rT);
     vec3 transformed = rR * vec3( position ) + rT;`
  );
  shader.vertexShader = vs;
}

function patchRigColorAndDepth(shader) {
  patchRigVertex(shader);
  let fs = shader.fragmentShader;
  if (!fs.includes('#include <color_fragment>')) return;

  fs = fs.replace(
    '#include <common>',
    `#include <common>
     varying float vMat;
     varying vec3 vAccent;
     varying float vBoost;`
  );
  fs = fs.replace(
    '#include <color_fragment>',
    `#include <color_fragment>
     if (vMat > 3.5) {
       diffuseColor.rgb = vec3(0.08, 0.10, 0.14);
     } else if (vMat > 2.5) {
       diffuseColor.rgb = vec3(0.95, 0.97, 1.0);
     } else if (vMat > 1.5) {
       diffuseColor.rgb = vec3(0.03, 0.06, 0.14);
     } else if (vMat > 0.5) {
       diffuseColor.rgb = vAccent;
     }`
  );
  fs = fs.replace(
    '#include <roughnessmap_fragment>',
    `float roughnessFactor = roughness;
     if (vMat > 3.5) roughnessFactor = 0.68;
     else if (vMat > 2.5) roughnessFactor = 0.55;
     else if (vMat > 1.5) roughnessFactor = 0.07;
     else if (vMat > 0.5) roughnessFactor = 0.25;
     else roughnessFactor = 0.42;`
  );
  fs = fs.replace(
    '#include <metalnessmap_fragment>',
    `float metalnessFactor = metalness;
     if (vMat > 3.5) metalnessFactor = 0.08;
     else if (vMat > 2.5) metalnessFactor = 0.0;
     else if (vMat > 1.5) metalnessFactor = 0.92;
     else if (vMat > 0.5) metalnessFactor = 0.48;
     else metalnessFactor = 0.12;`
  );
  fs = fs.replace(
    '#include <emissivemap_fragment>',
    `#include <emissivemap_fragment>
     float fres = pow(1.0 - clamp(abs(dot(normalize(normal), normalize(vViewPosition))), 0.0, 1.0), 3.0);
     vec3 rimCol = mix(vec3(0.15, 0.85, 1.0), vec3(1.0, 0.78, 0.12), step(1.1, vBoost));
     totalEmissiveRadiance += rimCol * fres * clamp(vBoost, 0.0, 1.6);`
  );
  shader.fragmentShader = fs;
}

export function createRacerRigMaterials() {
  const bodyMat = curvifyMaterial(
    new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.42, metalness: 0.15 }),
    'v7_racer_rig_body',
    patchRigColorAndDepth
  );
  const shadowMat = makeCurvedDepthMaterial(patchRigVertex, 'v7_racer_rig_depth');
  return { bodyMat, shadowMat };
}
