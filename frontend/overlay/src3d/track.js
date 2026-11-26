import * as THREE from 'three';
import { curvifyMaterial, makeCurvedDepthMaterial } from './curvedWorld.js';
import { makeCheckeredTrackTexture, makeFinishCheckerTexture, makeStripeTexture } from './textures.js';

export const WORLD_SCALE = 1.8;
const CHUNK_LEN = 16;
const NUM_CHUNKS = 14;
const TRACK_WIDTH = 7.4;

export class TrackSystem {
  constructor(scene, pfpCache) {
    this.scene = scene;
    this.pfpCache = pfpCache;

    this.trackTex = makeCheckeredTrackTexture();
    this.trackTex.repeat.set(2, 4);
    this.finishTex = makeFinishCheckerTexture();
    this.stripeTex = makeStripeTexture('#ffffff', '#ff3b7f');
    this.cpStripeTex = makeStripeTexture('#ffffff', '#10b981');

    this.sharedDepthMat = makeCurvedDepthMaterial();

    this.slabMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        map: this.trackTex,
        color: '#38bdf8',
        roughness: 0.42,
        metalness: 0.04,
      }),
      'curved_slab'
    );
    this.leftRailMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({ color: '#ff3b7f', roughness: 0.22, metalness: 0.1 }),
      'curved_rail_l'
    );
    this.rightRailMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({ color: '#06b6d4', roughness: 0.22, metalness: 0.1 }),
      'curved_rail_r'
    );
    this.archMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({ map: this.stripeTex, color: '#ffffff', roughness: 0.25 }),
      'curved_arch'
    );
    this.cloudMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.85, metalness: 0.0 }),
      'curved_cloud'
    );

    this.chunks = [];
    this.pinwheels = [];
    this.balloons = [];
    this.sweepers = [];
    this.bumpers = [];
    this._buildChunks();

    this.cpGates = [];
    this._buildCheckpointGates();

    this.finishGate = this._buildFinishGate();
    this.scarTotems = [];
    this._buildScarTotems();
  }

  _disableFrustumCulling(root) {
    root.traverse((obj) => {
      if (obj.isMesh || obj.isSprite) obj.frustumCulled = false;
    });
  }

  resetScarTextures() {
    for (let i = 0; i < this.scarTotems.length; i++) {
      this.scarTotems[i].faceMat.map = this.pfpCache.defaultTexture;
    }
  }

  _buildChunks() {
    const slabGeo = new THREE.BoxGeometry(TRACK_WIDTH, 0.9, CHUNK_LEN, 1, 1, 8);
    const railGeo = new THREE.CylinderGeometry(0.32, 0.32, CHUNK_LEN, 12, 8);
    railGeo.rotateX(Math.PI / 2);
    const archGeo = new THREE.TorusGeometry(4.2, 0.34, 10, 26, Math.PI);
    const cloudGeo = new THREE.SphereGeometry(1, 12, 10);
    const balloonGeo = new THREE.SphereGeometry(0.62, 14, 12);
    const bladeGeo = new THREE.BoxGeometry(0.32, 2.2, 0.12);
    const bumperGeo = new THREE.CylinderGeometry(0.54, 0.54, 0.88, 16);
    const sweeperBarGeo = new THREE.BoxGeometry(TRACK_WIDTH - 0.6, 0.36, 0.42, 4, 1, 1);
    const boostPadGeo = new THREE.BoxGeometry(2.0, 0.05, 1.3, 1, 1, 2);

    const sweeperMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({ color: '#fbbf24', emissive: '#f59e0b', emissiveIntensity: 0.25, roughness: 0.22 }),
      'curved_sweeper'
    );
    const bumperMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({ color: '#ec4899', roughness: 0.18, metalness: 0.1 }),
      'curved_bumper'
    );
    const boostMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({ color: '#22d3ee', emissive: '#06b6d4', emissiveIntensity: 0.55, roughness: 0.2 }),
      'curved_boost'
    );

    const balloonCols = ['#ff3b7f', '#fbbf24', '#06b6d4', '#a855f7', '#10b981'];

    for (let i = 0; i < NUM_CHUNKS; i++) {
      const grp = new THREE.Group();
      grp.position.z = (1 - i) * CHUNK_LEN;

      const slab = new THREE.Mesh(slabGeo, this.slabMat);
      slab.position.y = -0.45;
      slab.receiveShadow = true;
      grp.add(slab);

      const railL = new THREE.Mesh(railGeo, this.leftRailMat);
      railL.position.set(-TRACK_WIDTH / 2 - 0.12, 0.12, 0);
      railL.castShadow = true;
      railL.customDepthMaterial = this.sharedDepthMat;
      grp.add(railL);

      const railR = new THREE.Mesh(railGeo, this.rightRailMat);
      railR.position.set(TRACK_WIDTH / 2 + 0.12, 0.12, 0);
      railR.castShadow = true;
      railR.customDepthMaterial = this.sharedDepthMat;
      grp.add(railR);

      if (i % 2 === 0) {
        const arch = new THREE.Mesh(archGeo, this.archMat);
        arch.position.set(0, 0.2, 0);
        arch.castShadow = true;
        arch.customDepthMaterial = this.sharedDepthMat;
        grp.add(arch);

        const boostPad = new THREE.Mesh(boostPadGeo, boostMat);
        boostPad.position.set(0, 0.02, 2.2);
        grp.add(boostPad);

        // Spinning toy pinwheel
        const side = i % 4 === 0 ? -1 : 1;
        const pwGroup = new THREE.Group();
        pwGroup.position.set(side * (TRACK_WIDTH / 2 + 1.8), 2.5, 0);
        const pole = new THREE.Mesh(
          new THREE.CylinderGeometry(0.1, 0.1, 3.2, 8),
          curvifyMaterial(new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.4 }), 'curved_pole')
        );
        pole.position.y = -1.5;
        pwGroup.add(pole);

        const rotor = new THREE.Group();
        for (let b = 0; b < 4; b++) {
          const bMat = curvifyMaterial(
            new THREE.MeshStandardMaterial({ color: balloonCols[(i + b) % balloonCols.length], roughness: 0.25 }),
            `curved_blade_${(i + b) % balloonCols.length}`
          );
          const blade = new THREE.Mesh(bladeGeo, bMat);
          blade.rotation.z = (b * Math.PI) / 2;
          blade.position.set(Math.cos((b * Math.PI) / 2) * 0.9, Math.sin((b * Math.PI) / 2) * 0.9, 0.15);
          rotor.add(blade);
        }
        pwGroup.add(rotor);
        grp.add(pwGroup);
        this.pinwheels.push({ rotor, speed: side * 2.4 });
      } else {
        // Puffy 3D Cloud Cluster beside/below track
        const cSide = i % 4 === 1 ? -1 : 1;
        const cloud = new THREE.Group();
        cloud.position.set(cSide * (7.5 + (i % 3) * 2.0), -1.8, 0);
        [
          [0, 0, 0, 1.8],
          [-1.3, -0.3, 0.4, 1.3],
          [1.4, -0.2, -0.3, 1.4],
        ].forEach(([cx, cy, cz, cs]) => {
          const puff = new THREE.Mesh(cloudGeo, this.cloudMat);
          puff.position.set(cx, cy, cz);
          puff.scale.set(cs, cs * 0.72, cs);
          cloud.add(puff);
        });
        grp.add(cloud);

        // Floating clearcoat party balloon
        const bMat = curvifyMaterial(
          new THREE.MeshPhysicalMaterial({
            color: balloonCols[i % balloonCols.length],
            roughness: 0.15,
            clearcoat: 1.0,
          }),
          `curved_bal_${i % balloonCols.length}`
        );
        const bal = new THREE.Mesh(balloonGeo, bMat);
        bal.position.set(-cSide * (TRACK_WIDTH / 2 + 1.6), 3.6, 0);
        bal.scale.set(1, 1.22, 1);
        grp.add(bal);
        this.balloons.push({ mesh: bal, phase: i * 1.3, baseY: 3.6 });
      }

      // Dynamic Fall Guys Candy Obstacles
      if (i % 3 === 0) {
        const pivot = new THREE.Group();
        pivot.position.set(0, 3.85, -3.5);
        const bar = new THREE.Mesh(sweeperBarGeo, sweeperMat);
        bar.position.y = -1.15;
        pivot.add(bar);
        grp.add(pivot);
        this.sweepers.push({ pivot, phase: i * 1.7 });
      } else if (i % 3 === 1) {
        const bL = new THREE.Mesh(bumperGeo, bumperMat);
        bL.position.set(-TRACK_WIDTH / 2 + 0.75, 0.44, -2.5);
        const bR = new THREE.Mesh(bumperGeo, bumperMat);
        bR.position.set(TRACK_WIDTH / 2 - 0.75, 0.44, 2.5);
        grp.add(bL, bR);
        this.bumpers.push({ mesh: bL, phase: i * 1.1 }, { mesh: bR, phase: i * 1.1 + 1.5 });
      }

      this._disableFrustumCulling(grp);
      this.scene.add(grp);
      this.chunks.push(grp);
    }
  }

  _buildCheckpointGates() {
    const pillarGeo = new THREE.CylinderGeometry(0.28, 0.32, 5.2, 12);
    const barGeo = new THREE.BoxGeometry(TRACK_WIDTH + 0.8, 0.85, 0.45);
    for (let i = 0; i < 10; i++) {
      const grp = new THREE.Group();
      const mat = curvifyMaterial(
        new THREE.MeshStandardMaterial({ map: this.cpStripeTex, color: '#ffffff', roughness: 0.2 }),
        'curved_cp'
      );
      const pL = new THREE.Mesh(pillarGeo, mat);
      pL.position.set(-TRACK_WIDTH / 2 - 0.15, 2.6, 0);
      const pR = new THREE.Mesh(pillarGeo, mat);
      pR.position.set(TRACK_WIDTH / 2 + 0.15, 2.6, 0);
      const bar = new THREE.Mesh(
        barGeo,
        curvifyMaterial(
          new THREE.MeshStandardMaterial({
            color: '#10b981',
            emissive: '#10b981',
            emissiveIntensity: 0.4,
            roughness: 0.25,
          }),
          'curved_cp_bar'
        )
      );
      bar.position.set(0, 5.0, 0);
      grp.add(pL, pR, bar);
      grp.visible = false;
      this._disableFrustumCulling(grp);
      this.scene.add(grp);
      this.cpGates.push({ grp, barMat: bar.material });
    }
  }

  _buildFinishGate() {
    const grp = new THREE.Group();
    const pMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({ color: '#fbbf24', roughness: 0.2, metalness: 0.45 }),
      'curved_fin_p'
    );
    const pGeo = new THREE.CylinderGeometry(0.45, 0.55, 7.6, 16);
    const pL = new THREE.Mesh(pGeo, pMat);
    pL.position.set(-TRACK_WIDTH / 2 - 0.25, 3.8, 0);
    const pR = new THREE.Mesh(pGeo, pMat);
    pR.position.set(TRACK_WIDTH / 2 + 0.25, 3.8, 0);

    const banner = new THREE.Mesh(
      new THREE.BoxGeometry(TRACK_WIDTH + 1.4, 1.5, 0.6),
      curvifyMaterial(
        new THREE.MeshStandardMaterial({ map: this.finishTex, roughness: 0.2 }),
        'curved_fin_banner'
      )
    );
    banner.position.set(0, 6.8, 0);

    // Giant spinning 3D Golden Crown above finish arch
    const crown = new THREE.Group();
    crown.position.set(0, 9.2, 0);
    const baseRing = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 0.95, 0.75, 16),
      curvifyMaterial(
        new THREE.MeshStandardMaterial({
          color: '#fbbf24',
          emissive: '#f59e0b',
          emissiveIntensity: 0.55,
          metalness: 0.65,
          roughness: 0.18,
        }),
        'curved_crown'
      )
    );
    crown.add(baseRing);
    const spikeGeo = new THREE.ConeGeometry(0.32, 0.95, 8);
    for (let s = 0; s < 5; s++) {
      const ang = (s * Math.PI * 2) / 5;
      const sp = new THREE.Mesh(spikeGeo, baseRing.material);
      sp.position.set(Math.cos(ang) * 0.85, 0.75, Math.sin(ang) * 0.85);
      crown.add(sp);
    }

    grp.add(pL, pR, banner, crown);
    this._disableFrustumCulling(grp);
    this.scene.add(grp);
    return { grp, crown };
  }

  _buildScarTotems() {
    const postGeo = new THREE.CylinderGeometry(0.1, 0.1, 1.8, 8);
    const frameGeo = new THREE.CylinderGeometry(0.75, 0.75, 0.16, 20);
    frameGeo.rotateX(Math.PI / 2);
    const badgeGeo = new THREE.CircleGeometry(0.64, 24);

    for (let i = 0; i < 12; i++) {
      const grp = new THREE.Group();
      const post = new THREE.Mesh(
        postGeo,
        curvifyMaterial(new THREE.MeshStandardMaterial({ color: '#ff3b7f', roughness: 0.3 }), 'curved_scar_p')
      );
      post.position.y = 0.9;
      const frame = new THREE.Mesh(frameGeo, post.material);
      frame.position.y = 2.0;

      const faceMat = curvifyMaterial(
        new THREE.MeshBasicMaterial({ map: this.pfpCache.defaultTexture }),
        'curved_scar_face'
      );
      const face = new THREE.Mesh(badgeGeo, faceMat);
      face.position.set(0, 2.0, 0.1);
      grp.add(post, frame, face);
      grp.visible = false;
      this._disableFrustumCulling(grp);
      this.scene.add(grp);
      this.scarTotems.push({ grp, faceMat });
    }
  }

  update(meters, checkpointMeters, totalMeters, cpInterval, zoneState, teamMode, scars, elapsed, dt) {
    const runnerZ = -meters * WORLD_SCALE;

    // Recycle chunks stably using ring-buffer modulo slots so scenery never teleports
    const baseChunkIdx = Math.floor(-runnerZ / CHUNK_LEN);
    for (let i = 0; i < NUM_CHUNKS; i++) {
      const cIdx = baseChunkIdx - 2 + i;
      const slot = ((cIdx % NUM_CHUNKS) + NUM_CHUNKS) % NUM_CHUNKS;
      this.chunks[slot].position.z = -cIdx * CHUNK_LEN;
    }

    // Dynamic zone + team rail tinting
    const { zone, nextZone, blend } = zoneState;
    this.slabMat.color.copy(zone.tileB).lerp(nextZone.tileB, blend);
    this.archMat.color.copy(zone.arch).lerp(nextZone.arch, blend);

    if (teamMode && teamMode.enabled) {
      this.leftRailMat.color.set(teamMode.left_color || '#fbbf24');
      this.rightRailMat.color.set(teamMode.right_color || '#38bdf8');
    } else {
      this.leftRailMat.color.copy(zone.railA).lerp(nextZone.railA, blend);
      this.rightRailMat.color.copy(zone.railB).lerp(nextZone.railB, blend);
    }

    // Spin pinwheels, bob balloons & animate Fall Guys course obstacles
    for (let i = 0; i < this.pinwheels.length; i++) {
      this.pinwheels[i].rotor.rotation.z += this.pinwheels[i].speed * dt;
    }
    for (let i = 0; i < this.balloons.length; i++) {
      const b = this.balloons[i];
      b.mesh.position.y = b.baseY + Math.sin(elapsed * 2.2 + b.phase) * 0.45;
    }
    for (let i = 0; i < this.sweepers.length; i++) {
      const sw = this.sweepers[i];
      sw.pivot.rotation.z = Math.sin(elapsed * 2.6 + sw.phase) * 0.42;
    }
    for (let i = 0; i < this.bumpers.length; i++) {
      const bp = this.bumpers[i];
      const s = 1.0 + Math.sin(elapsed * 5.0 + bp.phase) * 0.14;
      bp.mesh.scale.set(s, 1.0, s);
    }

    // Checkpoint Gates
    let gateIdx = 0;
    for (let cm = cpInterval; cm < totalMeters && gateIdx < this.cpGates.length; cm += cpInterval) {
      const dist = cm - meters;
      if (dist > -12 && dist < 85) {
        const g = this.cpGates[gateIdx++];
        g.grp.visible = true;
        g.grp.position.z = -cm * WORLD_SCALE;
        const cleared = checkpointMeters >= cm;
        g.barMat.color.set(cleared ? '#10b981' : '#fbbf24');
        g.barMat.emissive.set(cleared ? '#10b981' : '#f59e0b');
      }
    }
    for (let i = gateIdx; i < this.cpGates.length; i++) {
      this.cpGates[i].grp.visible = false;
    }

    // Visible Finish Gate clamped inside horizon
    const remainUnits = Math.max(0, (totalMeters - meters) * WORLD_SCALE);
    const visUnits = Math.min(remainUnits, 130);
    this.finishGate.grp.position.z = runnerZ - visUnits;
    const scaleT = 1.0 - Math.min(1, remainUnits / 140) * 0.42;
    this.finishGate.grp.scale.setScalar(scaleT);
    this.finishGate.crown.rotation.y = elapsed * 1.9;
    this.finishGate.crown.position.y = 9.2 + Math.sin(elapsed * 3.0) * 0.35;

    // 3D Wall Scar Totems
    let sCount = 0;
    if (Array.isArray(scars)) {
      for (let i = 0; i < scars.length && sCount < this.scarTotems.length; i++) {
        const sc = scars[i];
        const dist = sc.meters - meters;
        if (dist < -14 || dist > 80) continue;
        const tot = this.scarTotems[sCount++];
        tot.grp.visible = true;
        const sideSign = sc.side < 0 ? -1 : 1;
        tot.grp.position.set(sideSign * (TRACK_WIDTH / 2 + 0.85), 0, -sc.meters * WORLD_SCALE);
        const tex = this.pfpCache.getTexture(sc.avatar_url, sc.nickname || sc.user_id);
        if (tot.faceMat.map !== tex) {
          tot.faceMat.map = tex;
        }
      }
    }
    for (let i = sCount; i < this.scarTotems.length; i++) {
      this.scarTotems[i].grp.visible = false;
      this.scarTotems[i].faceMat.map = this.pfpCache.defaultTexture;
    }
  }
}
