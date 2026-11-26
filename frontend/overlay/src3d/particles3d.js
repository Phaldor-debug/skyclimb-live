import * as THREE from 'three';

const MAX_PARTICLES = 320;

export class ParticlePool3D {
  constructor(scene) {
    const geo = new THREE.BoxGeometry(0.28, 0.28, 0.28);
    const mat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 0.25,
      metalness: 0.1,
    });
    this.mesh = new THREE.InstancedMesh(geo, mat, MAX_PARTICLES);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;

    this.active = new Uint8Array(MAX_PARTICLES);
    this.px = new Float32Array(MAX_PARTICLES);
    this.py = new Float32Array(MAX_PARTICLES);
    this.pz = new Float32Array(MAX_PARTICLES);
    this.vx = new Float32Array(MAX_PARTICLES);
    this.vy = new Float32Array(MAX_PARTICLES);
    this.vz = new Float32Array(MAX_PARTICLES);
    this.life = new Float32Array(MAX_PARTICLES);
    this.maxLife = new Float32Array(MAX_PARTICLES);
    this.size = new Float32Array(MAX_PARTICLES);
    this.grav = new Float32Array(MAX_PARTICLES);

    this.cursor = 0;
    this.activeCount = 0;
    this.dummy = new THREE.Object3D();
    this.tmpCol = new THREE.Color();

    for (let i = 0; i < MAX_PARTICLES; i++) {
      this.dummy.scale.set(0, 0, 0);
      this.dummy.updateMatrix();
      this.mesh.setMatrixAt(i, this.dummy.matrix);
      this.mesh.setColorAt(i, this.tmpCol.set('#ffffff'));
    }
    scene.add(this.mesh);
  }

  reset() {
    this.active.fill(0);
    this.activeCount = 0;
    for (let i = 0; i < MAX_PARTICLES; i++) {
      this.dummy.scale.set(0, 0, 0);
      this.dummy.updateMatrix();
      this.mesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  burst(x, y, z, colorHex, count = 18, speed = 8, grav = 18) {
    this.tmpCol.set(colorHex);
    for (let k = 0; k < count; k++) {
      const idx = this.cursor;
      this.cursor = (this.cursor + 1) % MAX_PARTICLES;

      this.active[idx] = 1;
      this.px[idx] = x + (Math.random() - 0.5) * 0.6;
      this.py[idx] = y + (Math.random() - 0.5) * 0.6;
      this.pz[idx] = z + (Math.random() - 0.5) * 0.6;

      const theta = Math.random() * Math.PI * 2;
      const spd = speed * (0.45 + Math.random() * 0.85);
      this.vx[idx] = Math.cos(theta) * spd;
      this.vy[idx] = 2.5 + Math.random() * speed * 0.9;
      this.vz[idx] = Math.sin(theta) * spd;
      this.life[idx] = 0.45 + Math.random() * 0.45;
      this.maxLife[idx] = this.life[idx];
      this.size[idx] = 0.7 + Math.random() * 0.9;
      this.grav[idx] = grav;

      this.mesh.setColorAt(idx, this.tmpCol);
    }
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }

  confetti(x, y, z, count = 40) {
    const palette = ['#ff3b7f', '#fbbf24', '#00e5ff', '#10b981', '#a855f7'];
    for (let k = 0; k < count; k++) {
      const idx = this.cursor;
      this.cursor = (this.cursor + 1) % MAX_PARTICLES;
      this.active[idx] = 1;
      this.px[idx] = x + (Math.random() - 0.5) * 4.5;
      this.py[idx] = y + Math.random() * 2.5;
      this.pz[idx] = z + (Math.random() - 0.5) * 3.0;
      this.vx[idx] = (Math.random() - 0.5) * 7;
      this.vy[idx] = 4 + Math.random() * 7;
      this.vz[idx] = (Math.random() - 0.5) * 7;
      this.life[idx] = 1.2 + Math.random() * 0.9;
      this.maxLife[idx] = this.life[idx];
      this.size[idx] = 0.9 + Math.random() * 0.6;
      this.grav[idx] = 7.5;
      this.tmpCol.set(palette[k % palette.length]);
      this.mesh.setColorAt(idx, this.tmpCol);
    }
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }

  update(dt, elapsed) {
    let count = 0;
    let dirty = false;
    for (let i = 0; i < MAX_PARTICLES; i++) {
      if (!this.active[i]) continue;
      dirty = true;
      this.life[i] -= dt;
      if (this.life[i] <= 0) {
        this.active[i] = 0;
        this.dummy.scale.set(0, 0, 0);
        this.dummy.updateMatrix();
        this.mesh.setMatrixAt(i, this.dummy.matrix);
        continue;
      }
      count += 1;
      this.vy[i] -= this.grav[i] * dt;
      this.px[i] += this.vx[i] * dt;
      this.py[i] += this.vy[i] * dt;
      this.pz[i] += this.vz[i] * dt;

      const s = Math.max(0.01, (this.life[i] / this.maxLife[i]) * this.size[i]);
      this.dummy.position.set(this.px[i], this.py[i], this.pz[i]);
      this.dummy.rotation.set(elapsed * 5 + i, elapsed * 4 + i, 0);
      this.dummy.scale.set(s, s, s);
      this.dummy.updateMatrix();
      this.mesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.activeCount = count;
    if (dirty) this.mesh.instanceMatrix.needsUpdate = true;
  }
}
