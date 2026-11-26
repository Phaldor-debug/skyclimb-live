import * as THREE from 'three';
import { curvifyMaterial } from './curvedWorld.js';

const WORLD_SCALE = 3.2;
const MAX_BEAMS = 8;
const MAX_RINGS = 8;

export class GiftFxSystem {
  constructor(scene) {
    this.scene = scene;
    this.beams = [];
    this.rings = [];
    this._beamCursor = 0;
    this._ringCursor = 0;

    const beamGeo = new THREE.CylinderGeometry(0.95, 1.45, 26, 14, 1, true);
    beamGeo.translate(0, 13, 0);

    for (let i = 0; i < MAX_BEAMS; i++) {
      const mat = curvifyMaterial(
        new THREE.MeshBasicMaterial({
          color: '#fb7185',
          transparent: true,
          opacity: 0.0,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide,
          depthWrite: false,
        }),
        'v71_gift_beam'
      );
      const mesh = new THREE.Mesh(beamGeo, mat);
      mesh.visible = false;
      mesh.frustumCulled = false;
      scene.add(mesh);
      this.beams.push({ mesh, mat, life: 0, maxLife: 0.95, x: 0, meters: 0 });
    }

    const ringGeo = new THREE.RingGeometry(0.65, 1.0, 28);
    ringGeo.rotateX(-Math.PI * 0.5);

    for (let i = 0; i < MAX_RINGS; i++) {
      const mat = curvifyMaterial(
        new THREE.MeshBasicMaterial({
          color: '#ef4444',
          transparent: true,
          opacity: 0.0,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide,
          depthWrite: false,
        }),
        'v71_gift_ring'
      );
      const mesh = new THREE.Mesh(ringGeo, mat);
      mesh.visible = false;
      mesh.frustumCulled = false;
      scene.add(mesh);
      this.rings.push({ mesh, mat, life: 0, maxLife: 0.72, maxRadius: 11.0 });
    }
  }

  spawnLaunchBeam(x, meters, colorHex = '#fb7185') {
    const slot = this.beams[this._beamCursor];
    this._beamCursor = (this._beamCursor + 1) % MAX_BEAMS;
    slot.life = 0.95;
    slot.maxLife = 0.95;
    slot.x = x;
    slot.meters = meters;
    slot.mat.color.set(colorHex);
    slot.mat.opacity = 0.78;
    slot.mesh.position.set(x, 0.1, -meters * WORLD_SCALE);
    slot.mesh.scale.set(1.1, 1.0, 1.1);
    slot.mesh.visible = true;

    this.spawnShockwave(x, meters, colorHex, 4.8);
  }

  spawnShockwave(x, meters, colorHex = '#ef4444', maxRadius = 11.0) {
    const slot = this.rings[this._ringCursor];
    this._ringCursor = (this._ringCursor + 1) % MAX_RINGS;
    slot.life = 0.72;
    slot.maxLife = 0.72;
    slot.maxRadius = maxRadius;
    slot.mat.color.set(colorHex);
    slot.mat.opacity = 0.92;
    slot.mesh.position.set(x, 0.18, -meters * WORLD_SCALE);
    slot.mesh.scale.set(0.9, 1.0, 0.9);
    slot.mesh.visible = true;
  }

  update(dt) {
    if (dt <= 0) return;
    for (let i = 0; i < MAX_BEAMS; i++) {
      const b = this.beams[i];
      if (b.life <= 0) continue;
      b.life -= dt;
      if (b.life <= 0) {
        b.mesh.visible = false;
        continue;
      }
      const p = 1.0 - b.life / b.maxLife;
      const radScale = 1.05 - p * 0.45;
      b.mesh.scale.set(radScale, 1.0 + p * 0.45, radScale);
      b.mat.opacity = Math.max(0, (1.0 - p) * (1.0 - p) * 0.78);
    }

    for (let i = 0; i < MAX_RINGS; i++) {
      const r = this.rings[i];
      if (r.life <= 0) continue;
      r.life -= dt;
      if (r.life <= 0) {
        r.mesh.visible = false;
        continue;
      }
      const p = 1.0 - r.life / r.maxLife;
      const ease = 1.0 - Math.pow(1.0 - p, 2);
      const rad = 0.9 + ease * r.maxRadius;
      r.mesh.scale.set(rad, 1.0, rad);
      r.mat.opacity = Math.max(0, (1.0 - p) * 0.92);
    }
  }

  reset() {
    for (let i = 0; i < MAX_BEAMS; i++) {
      this.beams[i].life = 0;
      this.beams[i].mesh.visible = false;
    }
    for (let i = 0; i < MAX_RINGS; i++) {
      this.rings[i].life = 0;
      this.rings[i].mesh.visible = false;
    }
  }
}
