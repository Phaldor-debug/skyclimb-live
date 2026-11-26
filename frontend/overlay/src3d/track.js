import * as THREE from 'three';
import { curvifyMaterial, makeCurvedDepthMaterial } from './curvedWorld.js';
import { makeCheckeredTrackTexture, makeFinishCheckerTexture, makeStripeTexture } from './textures.js';

export const WORLD_SCALE = 3.4;
export const TRACK_WIDTH = 7.6;
export const LANES = [-2.2, 0, 2.2];

function createSeededRng(seed) {
  let a = (seed >>> 0) || 1337;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class TrackSystem {
  constructor(scene, pfpCache, particles = null) {
    this.scene = scene;
    this.pfpCache = pfpCache;
    this.particles = particles;

    this.trackTex = makeCheckeredTrackTexture();
    this.trackTex.repeat.set(2, 2);
    this.finishTex = makeFinishCheckerTexture();
    this.stripeTex = makeStripeTexture('#ffffff', '#ff3b7f');
    this.cpStripeTex = makeStripeTexture('#ffffff', '#10b981');
    this.hazardStripeTex = makeStripeTexture('#fbbf24', '#1e293b');
    this.sharedDepthMat = makeCurvedDepthMaterial();

    this.slabMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({ map: this.trackTex, color: '#38bdf8', roughness: 0.38, metalness: 0.05 }),
      'v5_slab'
    );
    this.leftRailMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({ color: '#ff3b7f', roughness: 0.22, metalness: 0.1 }),
      'v5_rail_l'
    );
    this.rightRailMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({ color: '#06b6d4', roughness: 0.22, metalness: 0.1 }),
      'v5_rail_r'
    );
    this.archMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({ map: this.stripeTex, color: '#ffffff', roughness: 0.22 }),
      'v5_arch'
    );
    this.padMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        color: '#fbbf24',
        emissive: '#f59e0b',
        emissiveIntensity: 0.85,
        roughness: 0.2,
      }),
      'v5_pad'
    );
    this.sweeperMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        map: this.hazardStripeTex,
        color: '#ffffff',
        emissive: '#ef4444',
        emissiveIntensity: 0.25,
        roughness: 0.2,
      }),
      'v5_sweeper'
    );
    this.hammerMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        color: '#ef4444',
        emissive: '#ff3b7f',
        emissiveIntensity: 0.2,
        roughness: 0.22,
      }),
      'v5_hammer'
    );
    this.goldPlatMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        color: '#fbbf24',
        emissive: '#f59e0b',
        emissiveIntensity: 0.35,
        roughness: 0.2,
        metalness: 0.3,
      }),
      'v5_moving_plat'
    );
    this.cloudMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.85, metalness: 0.0 }),
      'v5_cloud'
    );
    this.dangerShadowMat = curvifyMaterial(
      new THREE.MeshBasicMaterial({ color: '#ef4444', transparent: true, opacity: 0.45, depthWrite: false }),
      'v5_shadow'
    );

    this.courseGroup = new THREE.Group();
    this.scene.add(this.courseGroup);

    this.segments = [];
    this.barrelZones = [];
    this.sceneryProps = [];
    this.barrels = [];
    this._barrelSpawnAcc = 0;
    this._buildBarrelPool();
    this._buildSceneryProps();

    this.cpGates = [];
    this._buildCheckpointGates();
    this.finishGate = this._buildFinishGate();
    this.scarTotems = [];
    this._buildScarTotems();

    this.buildCourse(20261126, 100, 25);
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

  _buildBarrelPool() {
    const barrelGeo = new THREE.CylinderGeometry(0.78, 0.78, 1.55, 16);
    barrelGeo.rotateZ(Math.PI / 2);
    const spikeRingGeo = new THREE.TorusGeometry(0.82, 0.11, 6, 14);
    spikeRingGeo.rotateY(Math.PI / 2);
    const barrelMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({ map: this.stripeTex, color: '#ffffff', roughness: 0.22 }),
      'v5_barrel'
    );
    const bossBarrelMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        color: '#9333ea',
        emissive: '#fbbf24',
        emissiveIntensity: 0.55,
        roughness: 0.2,
      }),
      'v5_boss_barrel'
    );
    const ringMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({ color: '#fbbf24', roughness: 0.2 }),
      'v5_barrel_ring'
    );

    for (let i = 0; i < 14; i++) {
      const grp = new THREE.Group();
      const body = new THREE.Mesh(barrelGeo, i % 4 === 0 ? bossBarrelMat : barrelMat);
      body.castShadow = true;
      body.customDepthMaterial = this.sharedDepthMat;
      const ring = new THREE.Mesh(spikeRingGeo, ringMat);
      grp.add(body, ring);
      grp.visible = false;
      this._disableFrustumCulling(grp);
      this.scene.add(grp);
      this.barrels.push({
        active: false,
        grp,
        meters: 0,
        x: 0,
        speedM: 6.2,
        isBoss: false,
        rotX: 0,
      });
    }
  }

  _buildSceneryProps() {
    const cloudGeo = new THREE.SphereGeometry(1, 10, 8);
    const balloonGeo = new THREE.SphereGeometry(0.68, 12, 10);
    const cols = ['#ff3b7f', '#fbbf24', '#06b6d4', '#a855f7', '#10b981'];
    for (let i = 0; i < 12; i++) {
      const grp = new THREE.Group();
      const side = i % 2 === 0 ? -1 : 1;
      const cloud = new THREE.Group();
      cloud.position.set(side * (6.8 + (i % 3) * 2.1), -2.8 - (i % 2) * 1.4, 0);
      [
        [0, 0, 0, 2.0],
        [-1.4, -0.3, 0.4, 1.4],
        [1.5, -0.2, -0.3, 1.5],
      ].forEach(([cx, cy, cz, cs]) => {
        const puff = new THREE.Mesh(cloudGeo, this.cloudMat);
        puff.position.set(cx, cy, cz);
        puff.scale.set(cs, cs * 0.68, cs);
        cloud.add(puff);
      });
      grp.add(cloud);

      const bal = new THREE.Mesh(
        balloonGeo,
        curvifyMaterial(
          new THREE.MeshPhysicalMaterial({ color: cols[i % cols.length], roughness: 0.16, clearcoat: 1.0 }),
          `v5_bal_${i % cols.length}`
        )
      );
      bal.position.set(-side * (TRACK_WIDTH / 2 + 1.9), 3.9, 0);
      bal.scale.set(1, 1.24, 1);
      grp.add(bal);

      this._disableFrustumCulling(grp);
      this.scene.add(grp);
      this.sceneryProps.push({ grp, bal, phase: i * 1.1 });
    }
  }

  _buildCheckpointGates() {
    const pillarGeo = new THREE.CylinderGeometry(0.3, 0.34, 5.4, 12);
    const barGeo = new THREE.BoxGeometry(TRACK_WIDTH + 1.0, 0.9, 0.5);
    for (let i = 0; i < 10; i++) {
      const grp = new THREE.Group();
      const mat = curvifyMaterial(
        new THREE.MeshStandardMaterial({ map: this.cpStripeTex, color: '#ffffff', roughness: 0.2 }),
        'v5_cp'
      );
      const pL = new THREE.Mesh(pillarGeo, mat);
      pL.position.set(-TRACK_WIDTH / 2 - 0.15, 2.7, 0);
      const pR = new THREE.Mesh(pillarGeo, mat);
      pR.position.set(TRACK_WIDTH / 2 + 0.15, 2.7, 0);
      const bar = new THREE.Mesh(
        barGeo,
        curvifyMaterial(
          new THREE.MeshStandardMaterial({
            color: '#10b981',
            emissive: '#10b981',
            emissiveIntensity: 0.45,
            roughness: 0.25,
          }),
          'v5_cp_bar'
        )
      );
      bar.position.set(0, 5.2, 0);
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
      'v5_fin_p'
    );
    const pGeo = new THREE.CylinderGeometry(0.45, 0.55, 7.8, 14);
    const pL = new THREE.Mesh(pGeo, pMat);
    pL.position.set(-TRACK_WIDTH / 2 - 0.25, 3.9, 0);
    const pR = new THREE.Mesh(pGeo, pMat);
    pR.position.set(TRACK_WIDTH / 2 + 0.25, 3.9, 0);

    const banner = new THREE.Mesh(
      new THREE.BoxGeometry(TRACK_WIDTH + 1.5, 1.5, 0.6),
      curvifyMaterial(new THREE.MeshStandardMaterial({ map: this.finishTex, roughness: 0.2 }), 'v5_fin_banner')
    );
    banner.position.set(0, 6.9, 0);

    const crown = new THREE.Group();
    crown.position.set(0, 9.4, 0);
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
        'v5_crown'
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
        curvifyMaterial(new THREE.MeshStandardMaterial({ color: '#ff3b7f', roughness: 0.3 }), 'v5_scar_p')
      );
      post.position.y = 0.9;
      const frame = new THREE.Mesh(frameGeo, post.material);
      frame.position.y = 2.0;
      const faceMat = curvifyMaterial(
        new THREE.MeshBasicMaterial({ map: this.pfpCache.defaultTexture }),
        'v5_scar_face'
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

  _makeDeckWithRails(grp, lenM) {
    const lenU = lenM * WORLD_SCALE;
    const zSegs = Math.max(2, Math.round(lenM * 0.8));
    const slab = new THREE.Mesh(new THREE.BoxGeometry(TRACK_WIDTH, 0.9, lenU, 1, 1, zSegs), this.slabMat);
    slab.position.set(0, -0.45, -lenU * 0.5);
    slab.receiveShadow = true;
    grp.add(slab);

    const railGeo = new THREE.CylinderGeometry(0.28, 0.28, lenU, 10, zSegs);
    railGeo.rotateX(Math.PI / 2);
    const railL = new THREE.Mesh(railGeo, this.leftRailMat);
    railL.position.set(-TRACK_WIDTH / 2 - 0.1, 0.14, -lenU * 0.5);
    railL.customDepthMaterial = this.sharedDepthMat;
    const railR = new THREE.Mesh(railGeo, this.rightRailMat);
    railR.position.set(TRACK_WIDTH / 2 + 0.1, 0.14, -lenU * 0.5);
    railR.customDepthMaterial = this.sharedDepthMat;
    grp.add(railL, railR);
  }

  buildCourse(seed = 20261126, totalMeters = 100, cpInterval = 25) {
    while (this.courseGroup.children.length > 0) {
      this.courseGroup.remove(this.courseGroup.children[0]);
    }
    this.segments.length = 0;
    this.barrelZones.length = 0;
    for (let i = 0; i < this.barrels.length; i++) {
      this.barrels[i].active = false;
      this.barrels[i].grp.visible = false;
    }

    const rand = createSeededRng(seed);
    const types = ['SWEEPER', 'SKY_GAP', 'BARREL_ZONE', 'HAMMER', 'GLASS_BRIDGE', 'MOVING_BRIDGE'];
    let curM = 0;
    let modIdx = 0;

    // 1. Start runway (0..6m)
    this._addSegment({ startM: 0, endM: 6, type: 'START' });
    curM = 6;

    while (curM < totalMeters - 6) {
      const rem = totalMeters - 6 - curM;
      // Keep checkpoint crossings solid safe pads
      const nextCp = Math.ceil((curM + 0.1) / cpInterval) * cpInterval;
      if (nextCp < totalMeters && nextCp - curM <= 3.5) {
        const endM = Math.min(totalMeters - 6, nextCp + 1.8);
        this._addSegment({ startM: curM, endM, type: 'SAFE_PAD' });
        curM = endM;
        continue;
      }

      const type = types[modIdx % types.length];
      modIdx += 1;
      const lenM =
        type === 'SKY_GAP'
          ? 7.0
          : type === 'BARREL_ZONE'
          ? 8.5
          : type === 'SWEEPER'
          ? 7.0
          : type === 'HAMMER'
          ? 6.8
          : type === 'GLASS_BRIDGE'
          ? 6.4
          : 6.6;

      if (rem < lenM + 1.5) {
        this._addSegment({ startM: curM, endM: totalMeters - 6, type: 'SAFE_PAD' });
        curM = totalMeters - 6;
        break;
      }

      const endM = curM + lenM;
      this._addSegment({ startM: curM, endM, type }, rand);
      curM = endM;
    }

    // Finish runway
    this._addSegment({ startM: curM, endM: totalMeters + 8, type: 'FINISH' });

    // Pre-warm two immediate rolling barrels so the opening frame looks chaotic immediately!
    this.spawnGiftBarrelWave(8, 2, false);
  }

  _addSegment(spec, rand = Math.random) {
    const { startM, endM, type } = spec;
    const grp = new THREE.Group();
    grp.position.set(0, 0, -startM * WORLD_SCALE);

    const seg = {
      startM,
      endM,
      type,
      floorY: 0,
      grp,
      padStartM: 0,
      padEndM: 0,
      gapStartM: 0,
      sweeperMidM: 0,
      sweeperSpeed: 0,
      sweeperPhase: 0,
      sweeperPivot: null,
      hammerMidM: 0,
      hammerSpeed: 0,
      hammerPhase: 0,
      hammerPivot: null,
      hammerShadow: null,
      bridgeStartM: 0,
      safeSide: 1,
      glassShattered: false,
      fragilePane: null,
      moveSpeed: 0,
      movePhase: 0,
      movingMesh: null,
    };

    const lenM = endM - startM;
    if (type === 'START' || type === 'FINISH' || type === 'SAFE_PAD') {
      this._makeDeckWithRails(grp, lenM);
      if (type === 'SAFE_PAD') {
        const arch = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.28, 8, 22, Math.PI), this.archMat);
        arch.position.set(0, 0.2, -(lenM * WORLD_SCALE) * 0.5);
        grp.add(arch);
      }
    } else if (type === 'SKY_GAP') {
      const solidLen = 3.2;
      seg.padStartM = startM + 1.6;
      seg.padEndM = startM + solidLen;
      seg.gapStartM = seg.padEndM;
      this._makeDeckWithRails(grp, solidLen);

      // Glowing trampoline jump pad at edge!
      const pad = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.26, 1.4 * WORLD_SCALE), this.padMat);
      pad.position.set(0, 0.14, -(2.45 * WORLD_SCALE));
      grp.add(pad);

      // Landing lip indicator on far edge
      const chev = new THREE.Mesh(new THREE.BoxGeometry(TRACK_WIDTH, 0.35, 0.45), this.goldPlatMat);
      chev.position.set(0, 0.05, -lenM * WORLD_SCALE);
      grp.add(chev);
    } else if (type === 'SWEEPER') {
      this._makeDeckWithRails(grp, lenM);
      seg.sweeperMidM = startM + lenM * 0.5;
      seg.sweeperSpeed = (rand() > 0.5 ? 1 : -1) * (2.35 + rand() * 0.7);
      seg.sweeperPhase = rand() * Math.PI * 2;

      const hub = new THREE.Mesh(
        new THREE.CylinderGeometry(0.65, 0.85, 1.0, 14),
        curvifyMaterial(new THREE.MeshStandardMaterial({ color: '#ff3b7f', roughness: 0.2 }), 'v5_hub')
      );
      hub.position.set(0, 0.5, -(lenM * 0.5) * WORLD_SCALE);
      grp.add(hub);

      const pivot = new THREE.Group();
      pivot.position.set(0, 0.65, -(lenM * 0.5) * WORLD_SCALE);
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 7.1, 12), this.sweeperMat);
      beam.rotation.z = Math.PI / 2;
      beam.castShadow = true;
      beam.customDepthMaterial = this.sharedDepthMat;
      pivot.add(beam);
      grp.add(pivot);
      seg.sweeperPivot = pivot;
    } else if (type === 'HAMMER') {
      this._makeDeckWithRails(grp, lenM);
      seg.hammerMidM = startM + lenM * 0.5;
      seg.hammerSpeed = 2.15 + rand() * 0.55;
      seg.hammerPhase = rand() * Math.PI * 2;

      const midZ = -(lenM * 0.5) * WORLD_SCALE;
      const arch = new THREE.Mesh(new THREE.TorusGeometry(4.4, 0.32, 8, 22, Math.PI), this.archMat);
      arch.position.set(0, 0.2, midZ);
      grp.add(arch);

      const pivot = new THREE.Group();
      pivot.position.set(0, 6.2, midZ);
      const arm = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.14, 4.9, 8),
        curvifyMaterial(new THREE.MeshStandardMaterial({ color: '#fbbf24', roughness: 0.25 }), 'v5_harm')
      );
      arm.position.y = -2.45;
      const head = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 2.1, 14), this.hammerMat);
      head.rotation.x = Math.PI / 2;
      head.position.y = -4.9;
      head.castShadow = true;
      head.customDepthMaterial = this.sharedDepthMat;
      pivot.add(arm, head);
      grp.add(pivot);

      const shadow = new THREE.Mesh(new THREE.CircleGeometry(1.1, 16), this.dangerShadowMat);
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.set(0, 0.05, midZ);
      grp.add(shadow);

      seg.hammerPivot = pivot;
      seg.hammerShadow = shadow;
    } else if (type === 'GLASS_BRIDGE') {
      const solidLen = 1.8;
      seg.bridgeStartM = startM + solidLen;
      seg.safeSide = rand() > 0.5 ? 1 : -1;
      this._makeDeckWithRails(grp, solidLen);

      const glassLenU = (lenM - solidLen) * WORLD_SCALE;
      const glassMidZ = -(solidLen + (lenM - solidLen) * 0.5) * WORLD_SCALE;
      const safeMat = curvifyMaterial(
        new THREE.MeshPhysicalMaterial({
          color: '#38bdf8',
          emissive: '#0ea5e9',
          emissiveIntensity: 0.2,
          transparent: true,
          opacity: 0.62,
          roughness: 0.08,
          clearcoat: 1.0,
        }),
        'v5_glass_safe'
      );
      const fragileMat = curvifyMaterial(
        new THREE.MeshPhysicalMaterial({
          color: '#f472b6',
          emissive: '#ec4899',
          emissiveIntensity: 0.22,
          transparent: true,
          opacity: 0.62,
          roughness: 0.08,
          clearcoat: 1.0,
        }),
        'v5_glass_frag'
      );

      [-1, 1].forEach((side) => {
        const isSafe = side === seg.safeSide;
        const pane = new THREE.Mesh(
          new THREE.BoxGeometry(3.0, 0.28, glassLenU - 0.35, 1, 1, 4),
          isSafe ? safeMat : fragileMat
        );
        pane.position.set(side * 1.85, -0.14, glassMidZ);
        grp.add(pane);
        if (!isSafe) seg.fragilePane = pane;
      });
    } else if (type === 'MOVING_BRIDGE') {
      const solidLen = 1.6;
      seg.bridgeStartM = startM + solidLen;
      seg.floorY = 0.08;
      seg.moveSpeed = 1.85 + rand() * 0.5;
      seg.movePhase = rand() * Math.PI * 2;
      this._makeDeckWithRails(grp, solidLen);

      const platLenU = (lenM - solidLen) * WORLD_SCALE;
      const plat = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.6, platLenU - 0.3, 1, 1, 4), this.goldPlatMat);
      plat.position.set(0, -0.22, -(solidLen + (lenM - solidLen) * 0.5) * WORLD_SCALE);
      plat.receiveShadow = true;
      grp.add(plat);
      seg.movingMesh = plat;
    } else if (type === 'BARREL_ZONE') {
      this._makeDeckWithRails(grp, lenM);
      const arch = new THREE.Mesh(new THREE.TorusGeometry(4.3, 0.36, 8, 22, Math.PI), this.archMat);
      arch.position.set(0, 0.2, -(lenM * 0.88) * WORLD_SCALE);
      grp.add(arch);
      this.barrelZones.push(seg);
    }

    this._disableFrustumCulling(grp);
    this.courseGroup.add(grp);
    this.segments.push(seg);
  }

  getMovingPlatformX(seg, elapsed) {
    return Math.sin(elapsed * seg.moveSpeed + seg.movePhase) * 2.1;
  }

  getHammerX(seg, elapsed) {
    return Math.sin(elapsed * seg.hammerSpeed + seg.hammerPhase) * 2.95;
  }

  getSweeperAngle(seg, elapsed) {
    return elapsed * seg.sweeperSpeed + seg.sweeperPhase;
  }

  spawnGiftBarrelWave(aheadBaseMeters, count = 1, isBoss = false) {
    let spawned = 0;
    const lanesShuffled = [...LANES].sort(() => Math.random() - 0.5);
    for (let i = 0; i < this.barrels.length && spawned < count; i++) {
      const b = this.barrels[i];
      if (b.active) continue;
      b.active = true;
      b.meters = aheadBaseMeters + 8.0 + spawned * 3.5;
      b.x = lanesShuffled[spawned % lanesShuffled.length];
      b.speedM = isBoss ? 7.8 : 6.0;
      b.isBoss = Boolean(isBoss);
      b.rotX = 0;
      b.grp.scale.setScalar(isBoss ? 1.55 : 1.0);
      b.grp.visible = true;
      b.grp.position.set(b.x, isBoss ? 1.2 : 0.78, -b.meters * WORLD_SCALE);
      spawned += 1;
    }
  }

  _findSegment(meters) {
    for (let i = 0; i < this.segments.length; i++) {
      const s = this.segments[i];
      if (meters >= s.startM && meters < s.endM) return s;
    }
    return this.segments[this.segments.length - 1] || null;
  }

  sampleGround(meters, x) {
    const seg = this._findSegment(meters);
    if (!seg) return { hasFloor: true, floorY: 0, isJumpPad: false };

    if (seg.type === 'SKY_GAP') {
      if (meters <= seg.gapStartM) {
        return {
          hasFloor: true,
          floorY: 0,
          isJumpPad: meters >= seg.padStartM,
        };
      }
      return { hasFloor: false, floorY: -10, isJumpPad: false };
    }

    if (seg.type === 'GLASS_BRIDGE') {
      if (meters < seg.bridgeStartM) return { hasFloor: true, floorY: 0, isJumpPad: false };
      if (Math.abs(x) < 0.2 || Math.abs(x) > 3.55) {
        return { hasFloor: false, floorY: -10, isJumpPad: false };
      }
      const side = x < 0 ? -1 : 1;
      if (side === seg.safeSide) {
        return { hasFloor: true, floorY: 0, isJumpPad: false };
      }
      if (!seg.glassShattered) {
        return { hasFloor: true, floorY: 0, isJumpPad: false, fragileSeg: seg };
      }
      return { hasFloor: false, floorY: -10, isJumpPad: false };
    }

    if (seg.type === 'MOVING_BRIDGE') {
      if (meters < seg.bridgeStartM) return { hasFloor: true, floorY: 0, isJumpPad: false };
      const platX = this._currentElapsed ? this.getMovingPlatformX(seg, this._currentElapsed) : 0;
      if (Math.abs(x - platX) <= 1.72) {
        return { hasFloor: true, floorY: 0.08, isJumpPad: false };
      }
      return { hasFloor: false, floorY: -10, isJumpPad: false };
    }

    return { hasFloor: true, floorY: 0, isJumpPad: false };
  }

  shatterGlass(seg, particles) {
    if (!seg || seg.glassShattered) return;
    seg.glassShattered = true;
    if (seg.fragilePane) seg.fragilePane.visible = false;
    if (particles) {
      const fx = -seg.safeSide * 1.85;
      const fz = -((seg.bridgeStartM + seg.endM) * 0.5) * WORLD_SCALE;
      particles.burst(fx, 0.2, fz, '#f472b6', 26, 9, 22);
    }
  }

  checkObstacleCollisions(meters, x, y, elapsed) {
    // 1. Giant rolling barrels
    for (let i = 0; i < this.barrels.length; i++) {
      const b = this.barrels[i];
      if (!b.active) continue;
      if (Math.abs(b.meters - meters) < 0.72 && Math.abs(b.x - x) < (b.isBoss ? 1.35 : 0.98) && y < (b.isBoss ? 2.0 : 1.25)) {
        return {
          hit: true,
          kind: 'barrel',
          pushMeters: b.isBoss ? 3.8 : 2.6,
          vx: (x >= b.x ? 1 : -1) * 5.0,
        };
      }
    }

    const seg = this._findSegment(meters);
    if (!seg) return { hit: false };

    // 2. Knee-height rotating sweeper beam
    if (seg.type === 'SWEEPER') {
      const dzM = meters - seg.sweeperMidM;
      if (Math.abs(dzM) < 1.15 && y < 1.05) {
        const ang = this.getSweeperAngle(seg, elapsed);
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const dzU = dzM * WORLD_SCALE;
        const proj = Math.abs(x * cx + dzU * cz);
        const perp = Math.abs(-x * cz + dzU * cx);
        if (proj < 3.55 && perp < 0.52) {
          return {
            hit: true,
            kind: 'sweeper',
            pushMeters: 2.8,
            vx: Math.sin(ang) * 5.5,
          };
        }
      }
    }

    // 3. Swinging overhead pendulum hammer
    if (seg.type === 'HAMMER') {
      const hx = this.getHammerX(seg, elapsed);
      if (Math.abs(meters - seg.hammerMidM) < 0.75 && Math.abs(x - hx) < 1.05 && y < 2.1) {
        return {
          hit: true,
          kind: 'hammer',
          pushMeters: 3.1,
          vx: (x >= hx ? 1 : -1) * 6.0,
        };
      }
    }

    return { hit: false };
  }

  getAIAdvice(meters, currentX, elapsed, skill = 0.85, preferredLaneX = 0) {
    let shouldJump = false;
    let targetLaneX = preferredLaneX;

    // Look ahead for jump edges & sweepers
    const aheadSeg = this._findSegment(meters + 0.9);
    const curSeg = this._findSegment(meters);
    const checkSeg = aheadSeg || curSeg;
    if (checkSeg) {
      if (checkSeg.type === 'SKY_GAP' && meters >= checkSeg.gapStartM - 0.8 && meters <= checkSeg.gapStartM + 0.3) {
        shouldJump = true;
      } else if (checkSeg.type === 'SWEEPER' && Math.abs(checkSeg.sweeperMidM - (meters + 0.8)) < 0.75) {
        if (skill > 0.35) shouldJump = true;
      } else if (checkSeg.type === 'GLASS_BRIDGE') {
        if (checkSeg.glassShattered || skill > 0.35) {
          targetLaneX = checkSeg.safeSide * 1.85 + Math.max(-0.5, Math.min(0.5, preferredLaneX * 0.2));
        } else {
          targetLaneX = -checkSeg.safeSide * 1.85;
        }
      } else if (checkSeg.type === 'MOVING_BRIDGE') {
        targetLaneX = this.getMovingPlatformX(checkSeg, elapsed + 0.25);
      } else if (checkSeg.type === 'HAMMER' && Math.abs(checkSeg.hammerMidM - meters) < 3.2) {
        const hx = this.getHammerX(checkSeg, elapsed + 0.25);
        targetLaneX = hx > 0 ? -2.2 : 2.2;
      }
    }

    // Dodge incoming barrels ahead
    for (let i = 0; i < this.barrels.length; i++) {
      const b = this.barrels[i];
      if (!b.active) continue;
      const dm = b.meters - meters;
      if (dm > 0.4 && dm < 5.0 && Math.abs(b.x - targetLaneX) < 1.3) {
        if (skill > 0.25) {
          let bestLane = targetLaneX;
          let bestDist = 0;
          for (let l = 0; l < LANES.length; l++) {
            const d = Math.abs(LANES[l] - b.x);
            if (d > bestDist) {
              bestDist = d;
              bestLane = LANES[l];
            }
          }
          targetLaneX = bestLane;
        }
        break;
      }
    }

    return { targetLaneX, shouldJump };
  }

  update(meters, checkpointMeters, totalMeters, cpInterval, zoneState, teamMode, scars, elapsed, dt) {
    this._currentElapsed = elapsed;
    const runnerZ = -meters * WORLD_SCALE;

    // Color theme & team rails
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

    // Visibility culling + live obstacle animations
    for (let i = 0; i < this.segments.length; i++) {
      const s = this.segments[i];
      const visible = s.endM >= meters - 10 && s.startM <= meters + 28;
      s.grp.visible = visible;
      if (!visible) continue;

      if (s.type === 'SWEEPER' && s.sweeperPivot) {
        s.sweeperPivot.rotation.y = this.getSweeperAngle(s, elapsed);
      } else if (s.type === 'HAMMER' && s.hammerPivot) {
        const hx = this.getHammerX(s, elapsed);
        s.hammerPivot.rotation.z = Math.asin(Math.max(-0.9, Math.min(0.9, hx / 4.9)));
        if (s.hammerShadow) s.hammerShadow.position.x = hx;
      } else if (s.type === 'MOVING_BRIDGE' && s.movingMesh) {
        s.movingMesh.position.x = this.getMovingPlatformX(s, elapsed);
      }
    }

    // Periodic live rolling barrels from visible BARREL_ZONEs
    if (dt > 0) {
      this._barrelSpawnAcc += dt;
      if (this._barrelSpawnAcc >= 1.35) {
        this._barrelSpawnAcc = 0;
        for (let i = 0; i < this.barrelZones.length; i++) {
          const bz = this.barrelZones[i];
          if (bz.endM > meters + 4 && bz.endM < meters + 24) {
            this.spawnGiftBarrelWave(bz.endM - 6, 1, false);
            break;
          }
        }
      }
      for (let i = 0; i < this.barrels.length; i++) {
        const b = this.barrels[i];
        if (!b.active) continue;
        b.meters -= b.speedM * dt;
        b.rotX += b.speedM * dt * 3.8;
        b.grp.position.set(b.x, b.isBoss ? 1.2 : 0.78, -b.meters * WORLD_SCALE);
        b.grp.rotation.x = b.rotX;
        if (b.meters < meters - 7) {
          b.active = false;
          b.grp.visible = false;
        }
      }
    }

    // Side sky clouds & balloons cycling around camera
    const baseProp = Math.floor(meters / 6);
    for (let i = 0; i < this.sceneryProps.length; i++) {
      const p = this.sceneryProps[i];
      const idx = baseProp - 2 + i;
      const slot = ((idx % this.sceneryProps.length) + this.sceneryProps.length) % this.sceneryProps.length;
      const target = this.sceneryProps[slot];
      target.grp.position.z = -idx * 6 * WORLD_SCALE;
      target.bal.position.y = 3.9 + Math.sin(elapsed * 2.4 + target.phase) * 0.45;
    }

    // Checkpoint Gates
    let gateIdx = 0;
    for (let cm = cpInterval; cm < totalMeters && gateIdx < this.cpGates.length; cm += cpInterval) {
      const dist = cm - meters;
      if (dist > -8 && dist < 35) {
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

    // Finish Gate
    const remainUnits = Math.max(0, (totalMeters - meters) * WORLD_SCALE);
    const visUnits = Math.min(remainUnits, 130);
    this.finishGate.grp.position.z = runnerZ - visUnits;
    const scaleT = 1.0 - Math.min(1, remainUnits / 140) * 0.4;
    this.finishGate.grp.scale.setScalar(scaleT);
    this.finishGate.crown.rotation.y = elapsed * 2.1;
    this.finishGate.crown.position.y = 9.4 + Math.sin(elapsed * 3.0) * 0.35;

    // 3D Wall Scar Totems
    let sCount = 0;
    if (Array.isArray(scars)) {
      for (let i = 0; i < scars.length && sCount < this.scarTotems.length; i++) {
        const sc = scars[i];
        const dist = sc.meters - meters;
        if (dist < -8 || dist > 35) continue;
        const tot = this.scarTotems[sCount++];
        tot.grp.visible = true;
        const sideSign = sc.side < 0 ? -1 : 1;
        tot.grp.position.set(sideSign * (TRACK_WIDTH / 2 + 0.9), 0, -sc.meters * WORLD_SCALE);
        const tex = this.pfpCache.getTexture(sc.avatar_url, sc.nickname || sc.user_id);
        if (tot.faceMat.map !== tex) tot.faceMat.map = tex;
      }
    }
    for (let i = sCount; i < this.scarTotems.length; i++) {
      this.scarTotems[i].grp.visible = false;
      this.scarTotems[i].faceMat.map = this.pfpCache.defaultTexture;
    }
  }
}
