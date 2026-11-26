import * as THREE from 'three';
import { curvifyMaterial, makeCurvedDepthMaterial } from './curvedWorld.js';
import {
  makeBoostPadTexture,
  makeBrushedMetalTexture,
  makeFinishCheckerTexture,
  makeHazardChevronTexture,
  makePbrSet,
  makeStadiumAsphaltTexture,
  makeStoneTexture,
  makeStripeTexture,
} from './textures.js';
import { ObstacleKit, prepMeshGeo, safeMergeParts } from './obstacleKit.js';
import { WorldScenery } from './worldScenery.js';

export const WORLD_SCALE = 3.2;
export const TRACK_WIDTH = 16.0;
export const LANES = [-6.0, -3.0, 0.0, 3.0, 6.0];
const GLASS_COL_XS = [-5.4, -1.8, 1.8, 5.4];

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

    this.asphaltTex = makeStadiumAsphaltTexture();
    this.asphaltTex.repeat.set(1, 2);
    this.asphaltPbr = makePbrSet({ size: 128, seed: 101, kind: 'asphalt', strength: 2.2 });

    this.metalTex = makeBrushedMetalTexture();
    this.stoneTex = makeStoneTexture();
    this.hazardTex = makeHazardChevronTexture();
    this.boostTex = makeBoostPadTexture();
    this.boostTex.repeat.set(1, 2);
    this.neonRailTex = makeBoostPadTexture();
    this.neonRailTex.repeat.set(1, 6);
    this.finishTex = makeFinishCheckerTexture();
    this.stripeTex = makeStripeTexture('#ffffff', '#ef4444');
    this.cpStripeTex = makeStripeTexture('#ffffff', '#10b981');
    this.sharedDepthMat = makeCurvedDepthMaterial();

    this.slabMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        map: this.asphaltTex,
        normalMap: this.asphaltPbr.normal,
        roughnessMap: this.asphaltPbr.orm,
        aoMap: this.asphaltPbr.orm,
        color: '#e2e8f0',
        roughness: 0.78,
        metalness: 0.05,
      }),
      'v7_slab'
    );
    this.leftRailMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.3, metalness: 0.75 }),
      'v7_rail_l'
    );
    this.rightRailMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.3, metalness: 0.75 }),
      'v7_rail_r'
    );
    this.neonRailMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        map: this.neonRailTex,
        color: '#22d3ee',
        emissive: '#06b6d4',
        emissiveIntensity: 1.85,
        roughness: 0.2,
      }),
      'v7_neon_rail'
    );
    this.padMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        map: this.boostTex,
        color: '#fef08a',
        emissive: '#f59e0b',
        emissiveIntensity: 1.5,
        roughness: 0.2,
        polygonOffset: true,
        polygonOffsetFactor: -1,
      }),
      'v7_pad'
    );
    this.boostMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        map: this.boostTex,
        color: '#cffafe',
        emissive: '#06b6d4',
        emissiveIntensity: 1.65,
        roughness: 0.18,
        polygonOffset: true,
        polygonOffsetFactor: -1,
      }),
      'v7_boost'
    );
    this.goldPlatMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        color: '#fbbf24',
        emissive: '#f59e0b',
        emissiveIntensity: 0.75,
        roughness: 0.22,
        metalness: 0.65,
        polygonOffset: true,
        polygonOffsetFactor: -1,
      }),
      'v7_gold_plat'
    );
    // Identical glossy tempered glass tint for safe & fragile panes (skill + caution, no color spoiler!)
    this.glassPaneMat = curvifyMaterial(
      new THREE.MeshPhysicalMaterial({
        color: '#7dd3fc',
        emissive: '#0284c7',
        emissiveIntensity: 0.24,
        transparent: true,
        opacity: 0.66,
        roughness: 0.08,
        metalness: 0.1,
        clearcoat: 1.0,
      }),
      'v7_glass_pane'
    );
    this.glassBezelMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.25, metalness: 0.85 }),
      'v7_glass_bezel'
    );
    this.templeMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({ map: this.stoneTex, color: '#d6d3d1', roughness: 0.88 }),
      'v7_temple_p'
    );

    this.obsKit = new ObstacleKit(scene, {
      stripeTex: this.stripeTex,
      hazardTex: this.hazardTex,
    });
    this.scenery = new WorldScenery(scene, this.obsKit);

    this.courseGroup = new THREE.Group();
    this.scene.add(this.courseGroup);

    this.segments = [];
    this._deckChunks = [];
    this.boulderZones = [];
    this.boulders = [];
    this._boulderSpawnAcc = 0;
    this._currentElapsed = 0;
    this._totalMeters = 450;

    this._buildBoulderPool();

    this.cpGates = [];
    this._buildCheckpointGates();
    this.finishGate = this._buildFinishGate();
    this.scarTotems = [];
    this._buildScarTotems();

    this.buildCourse(20261126, 450, 90);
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

  _buildBoulderPool() {
    const stoneGeo = this.obsKit.buildDisplacedBoulderGeo(1.15, 33);
    const drumGeo = new THREE.CylinderGeometry(0.95, 0.95, 2.3, 16);
    drumGeo.rotateZ(Math.PI / 2);

    const stoneMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        map: this.stoneTex,
        normalMap: this.obsKit.stonePbr.normal,
        roughnessMap: this.obsKit.stonePbr.orm,
        color: '#d6d3d1',
        roughness: 0.85,
        metalness: 0.05,
      }),
      'v7_boulder_stone'
    );
    const bossMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        map: this.stoneTex,
        color: '#581c87',
        emissive: '#f97316',
        emissiveIntensity: 0.9,
        roughness: 0.35,
      }),
      'v7_boulder_boss'
    );
    const drumMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        map: this.stripeTex,
        normalMap: this.obsKit.paintedPbr.normal,
        color: '#ffffff',
        roughness: 0.32,
        metalness: 0.4,
      }),
      'v7_boulder_drum'
    );

    for (let i = 0; i < 24; i++) {
      const grp = new THREE.Group();
      const isDrum = i % 3 === 1;
      const mat = i % 5 === 0 ? bossMat : isDrum ? drumMat : stoneMat;
      const body = new THREE.Mesh(isDrum ? drumGeo : stoneGeo, mat);
      body.castShadow = true;
      body.customDepthMaterial = this.sharedDepthMat;
      grp.add(body);
      grp.visible = false;
      this._disableFrustumCulling(grp);
      this.scene.add(grp);
      this.boulders.push({
        active: false,
        grp,
        meters: 0,
        x: 0,
        speedM: 7.5,
        isBoss: false,
        rotX: 0,
      });
    }
  }

  _buildCheckpointGates() {
    const pillarGeo = new THREE.CylinderGeometry(0.45, 0.55, 7.6, 12);
    const barGeo = new THREE.BoxGeometry(TRACK_WIDTH + 2.0, 1.15, 0.8);
    const pMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({ map: this.cpStripeTex, color: '#ffffff', roughness: 0.25, metalness: 0.25 }),
      'v7_cp_shared'
    );
    for (let i = 0; i < 12; i++) {
      const grp = new THREE.Group();
      const pL = new THREE.Mesh(pillarGeo, pMat);
      pL.position.set(-TRACK_WIDTH / 2 - 0.4, 3.8, 0);
      const pR = new THREE.Mesh(pillarGeo, pMat);
      pR.position.set(TRACK_WIDTH / 2 + 0.4, 3.8, 0);
      const bar = new THREE.Mesh(
        barGeo,
        curvifyMaterial(
          new THREE.MeshStandardMaterial({
            color: '#10b981',
            emissive: '#10b981',
            emissiveIntensity: 0.65,
            roughness: 0.25,
          }),
          'v7_cp_bar'
        )
      );
      bar.position.set(0, 7.4, 0);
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
      new THREE.MeshStandardMaterial({ color: '#fbbf24', roughness: 0.2, metalness: 0.72 }),
      'v7_fin_p'
    );
    const pGeo = new THREE.CylinderGeometry(0.65, 0.9, 11.2, 14);
    const pL = new THREE.Mesh(pGeo, pMat);
    pL.position.set(-TRACK_WIDTH / 2 - 0.5, 5.6, 0);
    const pR = new THREE.Mesh(pGeo, pMat);
    pR.position.set(TRACK_WIDTH / 2 + 0.5, 5.6, 0);

    const banner = new THREE.Mesh(
      new THREE.BoxGeometry(TRACK_WIDTH + 2.4, 2.3, 0.9),
      curvifyMaterial(new THREE.MeshStandardMaterial({ map: this.finishTex, roughness: 0.22 }), 'v7_fin_banner')
    );
    banner.position.set(0, 10.2, 0);

    // Flush finish-line floor checker strip + laser beam
    const floorStrip = new THREE.Mesh(
      new THREE.BoxGeometry(TRACK_WIDTH, 0.02, 1.8),
      curvifyMaterial(new THREE.MeshStandardMaterial({ map: this.finishTex, roughness: 0.4 }), 'v7_fin_floor')
    );
    floorStrip.position.set(0, 0.015, 0);

    const laser = new THREE.Mesh(
      new THREE.PlaneGeometry(TRACK_WIDTH, 3.6),
      curvifyMaterial(
        new THREE.MeshBasicMaterial({
          color: '#fbbf24',
          transparent: true,
          opacity: 0.22,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide,
          depthWrite: false,
        }),
        'v7_fin_laser'
      )
    );
    laser.position.set(0, 1.8, 0);

    const crownParts = [prepMeshGeo(new THREE.CylinderGeometry(1.75, 1.45, 1.15, 18), { pos: [0, 0, 0] })];
    const spikeGeo = new THREE.ConeGeometry(0.45, 1.35, 8);
    for (let s = 0; s < 5; s++) {
      const ang = (s * Math.PI * 2) / 5;
      crownParts.push(prepMeshGeo(spikeGeo, { pos: [Math.cos(ang) * 1.25, 1.1, Math.sin(ang) * 1.25] }));
    }
    const crown = new THREE.Mesh(safeMergeParts(crownParts), pMat);
    crown.position.set(0, 13.6, 0);

    grp.add(pL, pR, banner, floorStrip, laser, crown);
    this._disableFrustumCulling(grp);
    this.scene.add(grp);
    return { grp, crown };
  }

  _buildScarTotems() {
    const postGeo = new THREE.CylinderGeometry(0.14, 0.14, 2.2, 8);
    const frameGeo = new THREE.CylinderGeometry(0.95, 0.95, 0.2, 20);
    frameGeo.rotateX(Math.PI / 2);
    const badgeGeo = new THREE.CircleGeometry(0.82, 24);
    for (let i = 0; i < 12; i++) {
      const grp = new THREE.Group();
      const post = new THREE.Mesh(
        postGeo,
        curvifyMaterial(new THREE.MeshStandardMaterial({ color: '#ff3b7f', roughness: 0.3 }), 'v7_scar_p')
      );
      post.position.y = 1.1;
      const frame = new THREE.Mesh(frameGeo, post.material);
      frame.position.y = 2.5;
      const faceMat = curvifyMaterial(
        new THREE.MeshBasicMaterial({ map: this.pfpCache.defaultTexture }),
        'v7_scar_face'
      );
      const face = new THREE.Mesh(badgeGeo, faceMat);
      face.position.set(0, 2.5, 0.12);
      grp.add(post, frame, face);
      grp.visible = false;
      this._disableFrustumCulling(grp);
      this.scene.add(grp);
      this.scarTotems.push({ grp, faceMat });
    }
  }

  _makeDeckWithRails(grp, lenM, startOffsetM = 0, segStartM = 0) {
    const lenU = lenM * WORLD_SCALE;
    const zOffset = -startOffsetM * WORLD_SCALE;
    const zSegs = Math.max(2, Math.round(lenU / 2.5));
    this._deckChunks.push({
      startM: segStartM + startOffsetM,
      endM: segStartM + startOffsetM + lenM,
    });

    const slab = new THREE.Mesh(new THREE.BoxGeometry(TRACK_WIDTH, 1.1, lenU, 1, 1, zSegs), this.slabMat);
    slab.position.set(0, -0.55, zOffset - lenU * 0.5);
    slab.receiveShadow = true;
    grp.add(slab);

    // Beveled steel guardrails + glowing scrolling neon top trim
    const railGeo = new THREE.BoxGeometry(0.62, 0.65, lenU, 1, 1, zSegs);
    const railL = new THREE.Mesh(railGeo, this.leftRailMat);
    railL.position.set(-TRACK_WIDTH / 2 - 0.31, 0.25, zOffset - lenU * 0.5);
    railL.customDepthMaterial = this.sharedDepthMat;
    const railR = new THREE.Mesh(railGeo, this.rightRailMat);
    railR.position.set(TRACK_WIDTH / 2 + 0.31, 0.25, zOffset - lenU * 0.5);
    railR.customDepthMaterial = this.sharedDepthMat;

    const stripGeo = new THREE.BoxGeometry(0.24, 0.12, lenU, 1, 1, zSegs);
    const stripL = new THREE.Mesh(stripGeo, this.neonRailMat);
    stripL.position.set(-TRACK_WIDTH / 2 - 0.31, 0.62, zOffset - lenU * 0.5);
    const stripR = new THREE.Mesh(stripGeo, this.neonRailMat);
    stripR.position.set(TRACK_WIDTH / 2 + 0.31, 0.62, zOffset - lenU * 0.5);

    grp.add(railL, railR, stripL, stripR);
  }

  buildCourse(seed = 20261126, totalMeters = 450, cpInterval = 90) {
    this._totalMeters = totalMeters;
    const disposedGeos = new Set();
    this.courseGroup.traverse((obj) => {
      if (obj.isMesh && obj.geometry && !disposedGeos.has(obj.geometry)) {
        disposedGeos.add(obj.geometry);
        obj.geometry.dispose();
      }
    });
    while (this.courseGroup.children.length > 0) {
      this.courseGroup.remove(this.courseGroup.children[0]);
    }
    this.segments.length = 0;
    this._deckChunks.length = 0;
    this.boulderZones.length = 0;
    for (let i = 0; i < this.boulders.length; i++) {
      this.boulders[i].active = false;
      this.boulders[i].grp.visible = false;
    }

    const rand = createSeededRng(seed);
    const types = [
      'HURDLE_GATES',
      'SWEEPER',
      'BOOST_CHICANE',
      'SKY_GAP',
      'HAMMER',
      'GLASS_BRIDGE',
      'PISTON_WALL',
      'BOULDER_RUN',
    ];
    let curM = 0;
    let modIdx = 0;

    const startLen = Math.min(10, Math.max(6, Math.round(totalMeters * 0.08)));
    this._addSegment({ startM: 0, endM: startLen, type: 'START' }, rand);
    curM = startLen;

    while (curM < totalMeters - 10) {
      const rem = totalMeters - 10 - curM;
      const nextCp = Math.ceil((curM + 0.1) / cpInterval) * cpInterval;
      if (nextCp < totalMeters && nextCp - curM <= 5.0) {
        const endM = Math.min(totalMeters - 10, nextCp + 2.5);
        this._addSegment({ startM: curM, endM, type: 'SAFE_PAD' }, rand);
        curM = endM;
        continue;
      }

      const type = types[modIdx % types.length];
      modIdx += 1;
      const lenM =
        type === 'BOULDER_RUN'
          ? 15.0
          : type === 'BOOST_CHICANE' || type === 'GLASS_BRIDGE' || type === 'PISTON_WALL'
          ? 13.0
          : 12.0;

      if (rem < lenM + 2.0) {
        this._addSegment({ startM: curM, endM: totalMeters - 10, type: 'SAFE_PAD' }, rand);
        curM = totalMeters - 10;
        break;
      }

      const endM = curM + lenM;
      this._addSegment({ startM: curM, endM, type }, rand);
      curM = endM;
    }

    this._addSegment({ startM: curM, endM: totalMeters + 14, type: 'FINISH' }, rand);

    // Place Finish Gate at its TRUE world position (no scale hack!)
    this.finishGate.grp.position.set(0, 0, -totalMeters * WORLD_SCALE);
    this.finishGate.grp.scale.setScalar(1.0);

    // Build dense 3D bridge under-structure & 4 biome worlds matching exact deckChunks!
    this.scenery.buildWorld(this._deckChunks, this.segments, totalMeters);

    this.spawnGiftBarrelWave(Math.min(28, totalMeters * 0.35), 2, false);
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
      gapEndM: 0,
      sweeperMidM: 0,
      sweeperSpeed: 0,
      sweeperPhase: 0,
      sweeperPivots: [],
      hammerMidM: 0,
      hammerSpeed: 0,
      hammerPhase: 0,
      hammerPivots: [],
      hammerShadows: [],
      gateMidM: 0,
      gateKinds: [],
      boostZones: [],
      bumpers: [],
      pistons: [],
      bridgeStartM: 0,
      safeCols: [true, false, true, false],
      safeSide: 1,
      glassPanes: [null, null, null, null],
      shatteredAt: [-999, -999, -999, -999],
    };

    const lenM = endM - startM;
    if (type === 'START' || type === 'FINISH' || type === 'SAFE_PAD') {
      this._makeDeckWithRails(grp, lenM, 0, startM);
      if (type === 'START') {
        const startLine = new THREE.Mesh(new THREE.BoxGeometry(TRACK_WIDTH, 0.02, 1.4), this.goldPlatMat);
        startLine.position.set(0, 0.015, -(lenM - 1.0) * WORLD_SCALE);
        grp.add(startLine);
      }
    } else if (type === 'HURDLE_GATES') {
      this._makeDeckWithRails(grp, lenM, 0, startM);
      seg.gateMidM = startM + lenM * 0.55;
      const laneZ = -(lenM * 0.55) * WORLD_SCALE;
      const deckKinds = ['wall', 'wall', 'hurdle', 'hurdle', 'open'];
      for (let i = deckKinds.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        const tmp = deckKinds[i];
        deckKinds[i] = deckKinds[j];
        deckKinds[j] = tmp;
      }
      seg.gateKinds = deckKinds;
      for (let li = 0; li < LANES.length; li++) {
        const kind = deckKinds[li];
        const lx = LANES[li];
        if (kind === 'wall') {
          const tram = this.obsKit.buildTramBarrierGroup(2.75, 3.3, 4.4);
          tram.position.set(lx, 0, laneZ);
          grp.add(tram);
        } else if (kind === 'hurdle') {
          const hurdle = this.obsKit.buildTwinHurdleGroup(2.75, 1.05, 4.4);
          hurdle.position.set(lx, 0, laneZ);
          grp.add(hurdle);
        }
      }
    } else if (type === 'BOOST_CHICANE') {
      this._makeDeckWithRails(grp, lenM, 0, startM);
      seg.boostZones = [
        { x: -3.0, halfW: 1.5, mStart: startM + 2.8, mEnd: startM + 6.8 },
        { x: 3.0, halfW: 1.5, mStart: startM + 6.2, mEnd: startM + 10.2 },
      ];
      for (let i = 0; i < seg.boostZones.length; i++) {
        const bz = seg.boostZones[i];
        // Flush 0.02u decal top so feet never sink!
        const strip = new THREE.Mesh(
          new THREE.BoxGeometry(2.8, 0.02, (bz.mEnd - bz.mStart) * WORLD_SCALE),
          this.boostMat
        );
        strip.position.set(bz.x, 0.015, -(((bz.mStart + bz.mEnd) * 0.5) - startM) * WORLD_SCALE);
        grp.add(strip);
      }
      seg.bumpers = [
        { x: 0.0, m: startM + 4.8, radius: 1.05, hitAt: -99, mesh: null },
        { x: -4.6, m: startM + 8.6, radius: 1.05, hitAt: -99, mesh: null },
        { x: 4.6, m: startM + 8.6, radius: 1.05, hitAt: -99, mesh: null },
      ];
      for (let i = 0; i < seg.bumpers.length; i++) {
        const bp = seg.bumpers[i];
        const bMesh = this.obsKit.buildPopBumper(bp.x, -(bp.m - startM) * WORLD_SCALE);
        grp.add(bMesh);
        bp.mesh = bMesh;
      }
    } else if (type === 'SWEEPER') {
      this._makeDeckWithRails(grp, lenM, 0, startM);
      seg.sweeperMidM = startM + lenM * 0.52;
      seg.sweeperSpeed = (rand() > 0.5 ? 1 : -1) * (2.25 + rand() * 0.65);
      seg.sweeperPhase = rand() * Math.PI * 2;
      const midZ = -(seg.sweeperMidM - startM) * WORLD_SCALE;

      [-3.8, 3.8].forEach((hx) => {
        const pivot = this.obsKit.buildSweeperAssembly(grp, hx, midZ);
        seg.sweeperPivots.push(pivot);
      });
    } else if (type === 'HAMMER') {
      this._makeDeckWithRails(grp, lenM, 0, startM);
      seg.hammerMidM = startM + lenM * 0.52;
      seg.hammerSpeed = 2.0 + rand() * 0.5;
      seg.hammerPhase = rand() * Math.PI * 2;

      const midZ = -(seg.hammerMidM - startM) * WORLD_SCALE;
      this.obsKit.buildHammerGantry(grp, TRACK_WIDTH, midZ);

      [-3.5, 3.5].forEach((cx, idx) => {
        const { pivot, shadow } = this.obsKit.buildHammerPendulum(grp, cx, midZ);
        seg.hammerPivots.push({ pivot, centerX: cx, dir: idx === 0 ? 1 : -1 });
        seg.hammerShadows.push(shadow);
      });
    } else if (type === 'PISTON_WALL') {
      this._makeDeckWithRails(grp, lenM, 0, startM);
      seg.pistons = [
        { m: startM + 4.4, side: -1, phase: rand() * Math.PI * 2, speed: 2.35, mesh: null },
        { m: startM + 8.6, side: 1, phase: rand() * Math.PI * 2 + 1.8, speed: 2.35, mesh: null },
      ];
      for (let i = 0; i < seg.pistons.length; i++) {
        const ps = seg.pistons[i];
        ps.mesh = this.obsKit.buildPistonAssembly(grp, ps.side, -(ps.m - startM) * WORLD_SCALE, TRACK_WIDTH);
      }
    } else if (type === 'GLASS_BRIDGE') {
      const solidLen = 2.6;
      const landingLen = 2.0;
      seg.bridgeStartM = startM + solidLen;
      seg.bridgeEndM = endM - landingLen;
      const colsMask = [true, true, false, false];
      for (let i = colsMask.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        const tmp = colsMask[i];
        colsMask[i] = colsMask[j];
        colsMask[j] = tmp;
      }
      seg.safeCols = colsMask;
      seg.safeSide = colsMask[2] || colsMask[3] ? 1 : -1;

      this._makeDeckWithRails(grp, solidLen, 0, startM);
      this._makeDeckWithRails(grp, landingLen, lenM - landingLen, startM);

      const glassLenM = seg.bridgeEndM - seg.bridgeStartM;
      const glassLenU = glassLenM * WORLD_SCALE;
      const glassMidZ = -(solidLen + glassLenM * 0.5) * WORLD_SCALE;

      // Support steel I-beam rails between glass columns
      const beamXs = [-7.2, -3.6, 0, 3.6, 7.2];
      const supportGeo = new THREE.BoxGeometry(0.28, 0.36, glassLenU);
      for (let bi = 0; bi < beamXs.length; bi++) {
        const b = new THREE.Mesh(supportGeo, this.glassBezelMat);
        b.position.set(beamXs[bi], -0.22, glassMidZ);
        grp.add(b);
      }

      for (let ci = 0; ci < GLASS_COL_XS.length; ci++) {
        const pane = new THREE.Mesh(
          new THREE.BoxGeometry(3.25, 0.18, glassLenU - 0.35, 1, 1, 4),
          this.glassPaneMat
        );
        pane.position.set(GLASS_COL_XS[ci], -0.09, glassMidZ);
        grp.add(pane);
        seg.glassPanes[ci] = pane;
      }
    } else if (type === 'SKY_GAP') {
      // STRICT PHYSICS INVARIANT: solidLen = 6.4m (pad 4.4..6.4), open gap = 3.6m (6.4..10.0), landing deck = 2.0m (10.0..12.0)
      const solidLen = 6.4;
      const gapWidth = 3.6;
      const landOffsetM = solidLen + gapWidth;
      const landingLen = Math.max(1.5, lenM - landOffsetM);
      seg.padStartM = startM + 4.4;
      seg.padEndM = startM + solidLen;
      seg.gapStartM = startM + solidLen;
      seg.gapEndM = startM + landOffsetM;

      this._makeDeckWithRails(grp, solidLen, 0, startM);
      this._makeDeckWithRails(grp, landingLen, landOffsetM, startM);

      // Flush 0.02u glowing turbo launch pad + chrome lip + side thruster nozzles!
      const pad = new THREE.Mesh(new THREE.BoxGeometry(TRACK_WIDTH - 1.0, 0.02, 2.0 * WORLD_SCALE), this.padMat);
      pad.position.set(0, 0.015, -(5.4 * WORLD_SCALE));
      grp.add(pad);

      const nozGeo = new THREE.CylinderGeometry(0.32, 0.45, 0.9, 10);
      const flGeo = new THREE.ConeGeometry(0.38, 1.4, 8, 1, true);
      [-TRACK_WIDTH * 0.5 - 0.55, TRACK_WIDTH * 0.5 + 0.55].forEach((nx) => {
        const noz = new THREE.Mesh(nozGeo, this.obsKit.chromeMat);
        noz.rotation.x = 0.7;
        noz.position.set(nx, 0.5, -(6.1 * WORLD_SCALE));
        const fl = new THREE.Mesh(flGeo, this.obsKit.thrusterFlameMat);
        fl.rotation.x = 0.7 + Math.PI;
        fl.position.set(nx, -0.35, -(6.1 * WORLD_SCALE) + 0.65);
        grp.add(noz, fl);
      });

      const lip = new THREE.Mesh(new THREE.BoxGeometry(TRACK_WIDTH, 0.03, 0.8), this.goldPlatMat);
      lip.position.set(0, 0.015, -(landOffsetM * WORLD_SCALE + 0.4));
      grp.add(lip);
    } else if (type === 'BOULDER_RUN') {
      this._makeDeckWithRails(grp, lenM, 0, startM);
      const midZ = -(lenM * 0.88) * WORLD_SCALE;
      const templeParts = [
        prepMeshGeo(new THREE.BoxGeometry(1.7, 8.2, 1.7), { pos: [-TRACK_WIDTH / 2 - 0.1, 4.1, midZ] }),
        prepMeshGeo(new THREE.BoxGeometry(1.7, 8.2, 1.7), { pos: [TRACK_WIDTH / 2 + 0.1, 4.1, midZ] }),
        prepMeshGeo(new THREE.BoxGeometry(TRACK_WIDTH + 2.6, 2.0, 2.0), { pos: [0, 8.6, midZ] }),
      ];
      const templeArch = new THREE.Mesh(safeMergeParts(templeParts), this.templeMat);
      grp.add(templeArch);
      this.boulderZones.push(seg);
    }

    this._disableFrustumCulling(grp);
    this.courseGroup.add(grp);
    this.segments.push(seg);
  }

  getHammerX(seg, idx, elapsed) {
    const item = seg.hammerPivots[idx];
    const center = item ? item.centerX : idx === 0 ? -3.5 : 3.5;
    const dir = item ? item.dir : idx === 0 ? 1 : -1;
    return center + Math.sin(elapsed * seg.hammerSpeed + seg.hammerPhase) * 2.85 * dir;
  }

  getSweeperAngle(seg, idx, elapsed) {
    const sign = idx === 0 ? 1 : -1;
    return (elapsed * seg.sweeperSpeed + seg.sweeperPhase) * sign;
  }

  getPistonReachX(ps, elapsed) {
    const ext = Math.max(0, Math.sin(elapsed * ps.speed + ps.phase));
    return ext * 5.2;
  }

  spawnGiftBarrelWave(aheadBaseMeters, count = 1, isBoss = false) {
    let spawned = 0;
    const lanesShuffled = [...LANES].sort(() => Math.random() - 0.5);
    for (let i = 0; i < this.boulders.length && spawned < count; i++) {
      const b = this.boulders[i];
      if (b.active) continue;
      b.active = true;
      b.meters = aheadBaseMeters + 14.0 + spawned * 3.8;
      b.x = lanesShuffled[spawned % lanesShuffled.length];
      b.speedM = isBoss ? 8.8 : 6.8;
      b.isBoss = Boolean(isBoss);
      b.rotX = 0;
      b.grp.scale.setScalar(isBoss ? 1.55 : 1.0);
      b.grp.visible = true;
      b.grp.position.set(b.x, isBoss ? 1.65 : 1.08, -b.meters * WORLD_SCALE);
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

  findSafeRespawn(meters) {
    const probeStart = Math.max(1.0, meters - 1.5);
    for (let m = probeStart; m >= 0.5; m -= 0.75) {
      const seg = this._findSegment(m);
      if (!seg) continue;
      if (seg.type === 'SKY_GAP') {
        if (m < seg.padStartM - 0.4) return { meters: m, laneX: 0 };
        continue;
      }
      if (seg.type === 'GLASS_BRIDGE') {
        if (m < seg.bridgeStartM - 0.3) return { meters: m, laneX: 0 };
        continue;
      }
      return { meters: m, laneX: 0 };
    }
    return { meters: 1.5, laneX: 0 };
  }

  sampleGround(meters, x, elapsed = this._currentElapsed) {
    const seg = this._findSegment(meters);
    if (!seg) return { hasFloor: true, floorY: 0, isJumpPad: false, isBoostPad: false };

    if (Math.abs(x) > TRACK_WIDTH * 0.5 + 0.35) {
      return { hasFloor: false, floorY: -10, isJumpPad: false, isBoostPad: false };
    }

    if (seg.type === 'SKY_GAP') {
      if (meters <= seg.gapStartM) {
        return {
          hasFloor: true,
          floorY: 0,
          isJumpPad: meters >= seg.padStartM,
          isBoostPad: false,
        };
      }
      if (meters >= seg.gapEndM) {
        return { hasFloor: true, floorY: 0, isJumpPad: false, isBoostPad: false };
      }
      return { hasFloor: false, floorY: -10, isJumpPad: false, isBoostPad: false };
    }

    if (seg.type === 'GLASS_BRIDGE') {
      if (meters < seg.bridgeStartM || meters >= seg.bridgeEndM) {
        return { hasFloor: true, floorY: 0, isJumpPad: false, isBoostPad: false };
      }
      let bestIdx = -1;
      let bestDist = 99;
      for (let i = 0; i < GLASS_COL_XS.length; i++) {
        const d = Math.abs(x - GLASS_COL_XS[i]);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }
      if (bestIdx < 0 || bestDist > 1.72) {
        return { hasFloor: false, floorY: -10, isJumpPad: false, isBoostPad: false };
      }
      if (seg.safeCols[bestIdx]) {
        return { hasFloor: true, floorY: 0, isJumpPad: false, isBoostPad: false };
      }
      const shatteredAgo = elapsed - seg.shatteredAt[bestIdx];
      if (shatteredAgo >= 0 && shatteredAgo < 3.5) {
        return { hasFloor: false, floorY: -10, isJumpPad: false, isBoostPad: false };
      }
      return { hasFloor: true, floorY: 0, isJumpPad: false, isBoostPad: false, fragileSeg: seg, fragileCol: bestIdx };
    }

    if (seg.type === 'BOOST_CHICANE') {
      for (let i = 0; i < seg.boostZones.length; i++) {
        const bz = seg.boostZones[i];
        if (meters >= bz.mStart && meters <= bz.mEnd && Math.abs(x - bz.x) <= bz.halfW) {
          return { hasFloor: true, floorY: 0, isJumpPad: false, isBoostPad: true };
        }
      }
    }

    return { hasFloor: true, floorY: 0, isJumpPad: false, isBoostPad: false };
  }

  shatterGlass(seg, colIdx = 0, particles = null, elapsed = this._currentElapsed) {
    if (!seg) return;
    const prevAgo = elapsed - seg.shatteredAt[colIdx];
    if (prevAgo >= 0 && prevAgo < 3.5) return;
    seg.shatteredAt[colIdx] = elapsed;
    const pane = seg.glassPanes[colIdx];
    if (pane) pane.visible = false;
    const fx = GLASS_COL_XS[colIdx] || 0;
    const fz = -((seg.bridgeStartM + seg.bridgeEndM) * 0.5) * WORLD_SCALE;
    if (this.obsKit) this.obsKit.spawnGlassShards(fx, fz, 14);
    if (particles) {
      particles.burst(fx, 0.2, fz, '#7dd3fc', 16, 7, 16);
    }
  }

  checkObstacleCollisions(meters, x, y, elapsed = this._currentElapsed) {
    for (let i = 0; i < this.boulders.length; i++) {
      const b = this.boulders[i];
      if (!b.active) continue;
      if (
        Math.abs(b.meters - meters) < (b.isBoss ? 0.5 : 0.38) &&
        Math.abs(b.x - x) < (b.isBoss ? 1.55 : 1.15) &&
        y < (b.isBoss ? 2.4 : 1.75)
      ) {
        return {
          hit: true,
          kind: 'boulder',
          pushMeters: b.isBoss ? 4.2 : 2.8,
          vx: (x >= b.x ? 1 : -1) * 5.2,
        };
      }
    }

    const seg = this._findSegment(meters);
    if (!seg) return { hit: false };

    if (seg.type === 'HURDLE_GATES' && Math.abs(meters - seg.gateMidM) < 0.72) {
      for (let li = 0; li < LANES.length; li++) {
        const kind = seg.gateKinds[li];
        if (kind === 'open') continue;
        if (Math.abs(x - LANES[li]) < 1.38) {
          if (kind === 'wall' && y < 3.2) {
            return { hit: true, kind: 'wall', pushMeters: 3.0, vx: (x >= 0 ? -1 : 1) * 4.5 };
          }
          if (kind === 'hurdle' && y < 1.0) {
            return { hit: true, kind: 'hurdle', pushMeters: 2.2, vx: 0 };
          }
        }
      }
    }

    if (seg.type === 'BOOST_CHICANE') {
      for (let i = 0; i < seg.bumpers.length; i++) {
        const bp = seg.bumpers[i];
        const dm = (meters - bp.m) * WORLD_SCALE;
        const dx = x - bp.x;
        if (dx * dx + dm * dm < (bp.radius + 0.45) * (bp.radius + 0.45) && y < 1.7) {
          bp.hitAt = elapsed;
          return {
            hit: true,
            kind: 'bumper',
            pushMeters: 0.9,
            vx: (dx >= 0 ? 1 : -1) * 8.2,
          };
        }
      }
    }

    if (seg.type === 'SWEEPER') {
      const dzM = meters - seg.sweeperMidM;
      if (Math.abs(dzM) < 1.35 && y < 0.98) {
        const dzU = dzM * WORLD_SCALE;
        const hubXs = [-3.8, 3.8];
        for (let hi = 0; hi < 2; hi++) {
          const lx = x - hubXs[hi];
          const ang = this.getSweeperAngle(seg, hi, elapsed);
          const cx = Math.cos(ang);
          const cz = Math.sin(ang);
          const proj = Math.abs(lx * cx + dzU * cz);
          const perp = Math.abs(-lx * cz + dzU * cx);
          if (proj < 3.55 && perp < 0.55) {
            return {
              hit: true,
              kind: 'sweeper',
              pushMeters: 2.6,
              vx: Math.sin(ang) * 5.2,
            };
          }
        }
      }
    }

    if (seg.type === 'HAMMER' && Math.abs(meters - seg.hammerMidM) < 0.82 && y < 2.2) {
      for (let hi = 0; hi < 2; hi++) {
        const hx = this.getHammerX(seg, hi, elapsed);
        if (Math.abs(x - hx) < 1.1) {
          return {
            hit: true,
            kind: 'hammer',
            pushMeters: 3.1,
            vx: (x >= hx ? 1 : -1) * 6.5,
          };
        }
      }
    }

    if (seg.type === 'PISTON_WALL' && y < 2.2) {
      for (let pi = 0; pi < seg.pistons.length; pi++) {
        const ps = seg.pistons[pi];
        if (Math.abs(meters - ps.m) < 0.72) {
          const reach = this.getPistonReachX(ps, elapsed);
          const edgeInner = TRACK_WIDTH * 0.5 - reach;
          if ((ps.side < 0 && x < -edgeInner) || (ps.side > 0 && x > edgeInner)) {
            return {
              hit: true,
              kind: 'piston',
              pushMeters: 2.2,
              vx: -ps.side * 7.5,
            };
          }
        }
      }
    }

    return { hit: false };
  }

  getAIAdvice(meters, currentX, elapsed = this._currentElapsed, skill = 0.85, preferredLaneX = 0) {
    let shouldJump = false;
    let targetLaneX = preferredLaneX;

    const aheadSeg = this._findSegment(meters + 2.4);
    const curSeg = this._findSegment(meters);
    const seg = curSeg || aheadSeg;

    const examine = (s) => {
      if (!s) return;
      if (s.type === 'SKY_GAP') {
        targetLaneX = Math.max(-5.8, Math.min(5.8, preferredLaneX));
        if (meters >= s.padStartM - 0.2 && meters <= s.gapStartM + 0.2) {
          shouldJump = true;
        }
      } else if (s.type === 'SWEEPER') {
        if (Math.abs(s.sweeperMidM - (meters + 1.0)) < 1.15 && skill > 0.22) {
          shouldJump = true;
        }
      } else if (s.type === 'HURDLE_GATES' && s.gateMidM > meters - 0.5) {
        let bestLane = targetLaneX;
        let bestScore = -999;
        for (let li = 0; li < LANES.length; li++) {
          const kind = s.gateKinds[li];
          const score = (kind === 'open' ? 12 : kind === 'hurdle' ? 6 : -40) - Math.abs(LANES[li] - preferredLaneX) * 0.6;
          if (score > bestScore) {
            bestScore = score;
            bestLane = LANES[li];
          }
        }
        targetLaneX = bestLane;
        const closestLaneIdx = LANES.reduce((best, lx, i) => (Math.abs(lx - currentX) < Math.abs(LANES[best] - currentX) ? i : best), 0);
        if (s.gateKinds[closestLaneIdx] === 'hurdle' && Math.abs(s.gateMidM - (meters + 1.1)) < 1.15 && skill > 0.25) {
          shouldJump = true;
        }
      } else if (s.type === 'GLASS_BRIDGE') {
        if (skill > 0.28) {
          let bestCol = 0;
          let bestScore = -999;
          for (let ci = 0; ci < GLASS_COL_XS.length; ci++) {
            const safe = s.safeCols[ci];
            const score = (safe ? 20 : -20) - Math.abs(GLASS_COL_XS[ci] - preferredLaneX) * 0.5;
            if (score > bestScore) {
              bestScore = score;
              bestCol = ci;
            }
          }
          targetLaneX = GLASS_COL_XS[bestCol];
        } else {
          targetLaneX = GLASS_COL_XS[Math.abs(Math.round(preferredLaneX)) % GLASS_COL_XS.length];
        }
      } else if (s.type === 'HAMMER' && Math.abs(s.hammerMidM - meters) < 4.5) {
        const hL = this.getHammerX(s, 0, elapsed + 0.3);
        const hR = this.getHammerX(s, 1, elapsed + 0.3);
        targetLaneX = Math.abs(currentX - hL) < Math.abs(currentX - hR) ? (hL < -3.5 ? -0.4 : -5.8) : (hR > 3.5 ? 0.4 : 5.8);
      } else if (s.type === 'PISTON_WALL') {
        targetLaneX = Math.max(-1.8, Math.min(1.8, preferredLaneX * 0.25));
      } else if (s.type === 'BOOST_CHICANE') {
        for (let i = 0; i < s.boostZones.length; i++) {
          const bz = s.boostZones[i];
          if (meters <= bz.mEnd && bz.mStart - meters < 4.5 && Math.abs(bz.x - preferredLaneX) < 3.6) {
            targetLaneX = bz.x;
            break;
          }
        }
      }
    };

    if (curSeg && curSeg !== aheadSeg) {
      examine(curSeg);
      if (aheadSeg && (aheadSeg.type === 'SKY_GAP' || aheadSeg.type === 'HURDLE_GATES' || aheadSeg.type === 'GLASS_BRIDGE')) {
        if (curSeg.type !== 'SKY_GAP' && curSeg.type !== 'GLASS_BRIDGE') {
          examine(aheadSeg);
        }
      }
    } else {
      examine(seg);
    }

    for (let i = 0; i < this.boulders.length; i++) {
      const b = this.boulders[i];
      if (!b.active) continue;
      const dm = b.meters - meters;
      if (dm > 0.4 && dm < 6.5 && Math.abs(b.x - targetLaneX) < 1.65) {
        if (skill > 0.2) {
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

    // Scroll neon rail & turbo chevron textures forward smoothly
    if (dt > 0) {
      this.neonRailTex.offset.y = (this.neonRailTex.offset.y - dt * 1.6) % 1;
      this.boostTex.offset.y = (this.boostTex.offset.y - dt * 2.2) % 1;
    }

    const { zone, nextZone, blend } = zoneState;
    this.slabMat.color.copy(zone.tileB).lerp(nextZone.tileB, blend);
    if (teamMode && teamMode.enabled) {
      this.neonRailMat.emissive.set(teamMode.left_color || '#fbbf24');
    } else {
      this.neonRailMat.emissive.copy(zone.railA).lerp(nextZone.railA, blend);
    }

    for (let i = 0; i < this.segments.length; i++) {
      const s = this.segments[i];
      const visible = s.endM >= meters - 22 && s.startM <= meters + 46;
      s.grp.visible = visible;
      if (!visible) continue;

      if (s.type === 'SWEEPER') {
        for (let hi = 0; hi < s.sweeperPivots.length; hi++) {
          s.sweeperPivots[hi].rotation.y = this.getSweeperAngle(s, hi, elapsed);
        }
      } else if (s.type === 'HAMMER') {
        for (let hi = 0; hi < s.hammerPivots.length; hi++) {
          const item = s.hammerPivots[hi];
          const hx = this.getHammerX(s, hi, elapsed);
          const dx = hx - item.centerX;
          item.pivot.rotation.z = Math.asin(Math.max(-0.9, Math.min(0.9, dx / 6.55)));
          if (s.hammerShadows[hi]) s.hammerShadows[hi].position.x = hx;
        }
      } else if (s.type === 'PISTON_WALL') {
        for (let pi = 0; pi < s.pistons.length; pi++) {
          const ps = s.pistons[pi];
          if (!ps.mesh) continue;
          const reach = this.getPistonReachX(ps, elapsed);
          ps.mesh.position.x = ps.side * (TRACK_WIDTH * 0.5 + 0.85 - reach);
        }
      } else if (s.type === 'BOOST_CHICANE') {
        for (let bi = 0; bi < s.bumpers.length; bi++) {
          const bp = s.bumpers[bi];
          if (!bp.mesh) continue;
          const dtHit = elapsed - bp.hitAt;
          const sc = dtHit >= 0 && dtHit < 0.4 ? 1.0 + 0.18 * Math.exp(-9 * dtHit) : 1.0;
          bp.mesh.scale.set(sc, 1.0 / sc, sc);
        }
      } else if (s.type === 'GLASS_BRIDGE') {
        for (let ci = 0; ci < s.glassPanes.length; ci++) {
          const pane = s.glassPanes[ci];
          if (!pane || s.safeCols[ci]) continue;
          const brokenAgo = elapsed - s.shatteredAt[ci];
          pane.visible = !(brokenAgo >= 0 && brokenAgo < 3.5);
        }
      }
    }

    if (dt > 0) {
      this._boulderSpawnAcc += dt;
      if (this._boulderSpawnAcc >= 1.25) {
        this._boulderSpawnAcc = 0;
        for (let i = 0; i < this.boulderZones.length; i++) {
          const bz = this.boulderZones[i];
          if (bz.endM > meters - 2 && bz.startM < meters + 40) {
            this.spawnGiftBarrelWave(bz.endM - 6, 1, false);
            break;
          }
        }
      }
      for (let i = 0; i < this.boulders.length; i++) {
        const b = this.boulders[i];
        if (!b.active) continue;
        b.meters -= b.speedM * dt;
        b.rotX += b.speedM * dt * 3.5;
        const bg = this.sampleGround(b.meters, b.x, elapsed);
        if (!bg.hasFloor) {
          b.dropY = (b.dropY || 0) - 18.0 * dt;
        } else {
          b.dropY = 0;
        }
        const by = (b.isBoss ? 1.65 : 1.08) + (b.dropY || 0);
        b.grp.position.set(b.x, by, -b.meters * WORLD_SCALE);
        b.grp.rotation.x = b.rotX;
        if (b.meters < meters - 24 || by < -4.0) {
          b.active = false;
          b.dropY = 0;
          b.grp.visible = false;
        }
      }
      if (this.obsKit) this.obsKit.updateShards(dt);
    }

    if (this.scenery) {
      this.scenery.update(meters, elapsed, zoneState, totalMeters);
    }

    let gateIdx = 0;
    for (let cm = cpInterval; cm < totalMeters && gateIdx < this.cpGates.length; cm += cpInterval) {
      const dist = cm - meters;
      if (dist > -24 && dist < 64) {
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

    // Finish gate sits at true -totalMeters * WORLD_SCALE (no scale hack)
    this.finishGate.crown.rotation.y = elapsed * 2.1;
    this.finishGate.crown.position.y = 13.6 + Math.sin(elapsed * 3.0) * 0.45;

    let sCount = 0;
    if (Array.isArray(scars)) {
      for (let i = 0; i < scars.length && sCount < this.scarTotems.length; i++) {
        const sc = scars[i];
        const dist = sc.meters - meters;
        if (dist < -24 || dist > 55) continue;
        const tot = this.scarTotems[sCount++];
        tot.grp.visible = true;
        const sideSign = sc.side < 0 ? -1 : 1;
        tot.grp.position.set(sideSign * (TRACK_WIDTH / 2 + 1.2), 0, -sc.meters * WORLD_SCALE);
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
