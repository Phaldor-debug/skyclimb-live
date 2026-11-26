import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { bindCurveUniforms, CURVE_APPLY_GLSL, CURVE_UNIFORM_DECL, curvifyMaterial } from './curvedWorld.js';
import { WORLD_SCALE, TRACK_WIDTH } from './track.js';
import { buildRacerLOD0Geometry, createRacerRigMaterials, rigUniforms } from './racerRig.js';

export const MAX_RACERS = 200;

const FIRST_NAMES = [
  'Ayşe', 'Mert', 'Zeynep', 'Efekan', 'Kaan', 'Selin', 'Emre', 'Buse', 'Yusuf', 'Defne',
  'Arda', 'Melis', 'Burak', 'Eda', 'Tarık', 'İrem', 'Furkan', 'Ece', 'Can', 'Berna',
  'Sinan', 'Dila', 'Kerem', 'Nazlı', 'Ömer', 'Su', 'Alp', 'Ceren', 'Barış', 'Sude',
  'Tuna', 'Ela', 'Onur', 'Hazal', 'Emir', 'Maya', 'Deniz', 'Eren', 'Aslı', 'Yiğit',
  'Cem', 'Nisa', 'Umut', 'Azra', 'Berk', 'Yağmur', 'Doruk', 'Lina', 'Poyraz', 'Ada',
];
const TAGS = ['TR', 'VIP', 'PRO', 'GG', 'LIVE', 'X', '99', 'TV', 'FAST', 'KING'];
const JERSEY_PALETTE = [
  '#38bdf8', '#fbbf24', '#f43f5e', '#10b981', '#a855f7',
  '#fb7185', '#22d3ee', '#f97316', '#84cc16', '#ec4899',
];
const HELMET_ACCENTS = [
  '#ffffff', '#fde047', '#38bdf8', '#f472b6', '#34d399',
  '#fb923c', '#c084fc', '#f8fafc', '#22d3ee', '#facc15',
];

const BOT_MUTED_SLATE = new THREE.Color('#64748b');

const PACK = {
  anchorPct: 0.3,
  catchStart: 3.0,
  catchFull: 26.0,
  catchMax: 0.38,
  dragStart: 9.0,
  dragFull: 22.0,
  dragMax: 0.24,
  graceSec: 4.0,
  capMult: 2.9,
};

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export class CrowdRacerSystem {
  constructor(scene, pfpCache = null, crowdSize = 100) {
    this.scene = scene;
    this.pfpCache = pfpCache;
    this.MAX_RACERS = MAX_RACERS;
    this.activeCount = clamp(crowdSize || 100, 20, MAX_RACERS);
    this.deferSync = false;

    this.racers = [];
    this.sortedIndices = new Int32Array(MAX_RACERS);
    this.leaderSlot = 0;
    this.prevLeaderId = '';
    this._projVec = new THREE.Vector3();
    this._dummy = new THREE.Object3D();
    this._colorTmp = new THREE.Color();

    // Allocation-free spatial bucketing structures (zero GC per frame)
    this._bucketHead = new Int32Array(600);
    this._bucketNext = new Int32Array(MAX_RACERS);
    this._bucketItems = new Int32Array(MAX_RACERS);

    this._initInstancedMeshes();
    this._initLeaderCrown();
    this._initSlots();
    this.resetCourse(0);
  }

  _initInstancedMeshes() {
    // 1. Primary GPU-skinned articulated athletic runner (LOD0 + custom animated depth shadow)
    const lod0Geo = buildRacerLOD0Geometry();
    this._animArray = new Float32Array(MAX_RACERS * 4);
    this._accentArray = new Float32Array(MAX_RACERS * 3);
    this._animAttr = new THREE.InstancedBufferAttribute(this._animArray, 4);
    this._accentAttr = new THREE.InstancedBufferAttribute(this._accentArray, 3);
    this._animAttr.setUsage(THREE.DynamicDrawUsage);
    this._accentAttr.setUsage(THREE.DynamicDrawUsage);
    lod0Geo.setAttribute('iAnim', this._animAttr);
    lod0Geo.setAttribute('iAccent', this._accentAttr);

    const { bodyMat, shadowMat } = createRacerRigMaterials();
    this.bodyInst = new THREE.InstancedMesh(lod0Geo, bodyMat, MAX_RACERS);
    this.bodyInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.bodyInst.frustumCulled = false;
    this.bodyInst.castShadow = true;
    this.bodyInst.customDepthMaterial = shadowMat;
    this.bodyInst.count = this.activeCount;
    this.scene.add(this.bodyInst);

    // 2. Ground contact shadow + real viewer ring decals (hidden over SKY_GAP/void!)
    const decalGeo = new THREE.PlaneGeometry(1.5, 1.5);
    decalGeo.rotateX(-Math.PI / 2);
    this._decalArray = new Float32Array(MAX_RACERS * 2); // x=opacity, y=ringMode (0=shadow,1=cyan,2=gold)
    this._decalAttr = new THREE.InstancedBufferAttribute(this._decalArray, 2);
    this._decalAttr.setUsage(THREE.DynamicDrawUsage);
    decalGeo.setAttribute('iDecal', this._decalAttr);
    const decalMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      uniforms: {
        uCurveOrigin: new THREE.Uniform(new THREE.Vector3()),
      },
      vertexShader: /* glsl */ `
        ${CURVE_UNIFORM_DECL}
        attribute vec2 iDecal;
        varying vec2 vUv;
        varying vec2 vDecal;
        void main() {
          vUv = uv;
          vDecal = iDecal;
          vec3 transformed = position;
          ${CURVE_APPLY_GLSL}
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec2 vUv;
        varying vec2 vDecal;
        void main() {
          float r = length(vUv - 0.5) * 2.0;
          if (r > 1.0) discard;
          float shadow = smoothstep(0.95, 0.15, r) * 0.52 * vDecal.x;
          vec3 col = vec3(0.02, 0.04, 0.08);
          float alpha = shadow;
          if (vDecal.y > 0.5) {
            float ring = smoothstep(0.68, 0.78, r) * smoothstep(0.98, 0.86, r);
            vec3 rCol = vDecal.y > 1.5 ? vec3(1.0, 0.78, 0.14) : vec3(0.14, 0.85, 0.98);
            col = mix(col, rCol, ring);
            alpha = max(alpha, ring * 0.9);
          }
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    bindCurveUniforms({ uniforms: decalMat.uniforms });
    this.contactDecalInst = new THREE.InstancedMesh(decalGeo, decalMat, MAX_RACERS);
    this.contactDecalInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.contactDecalInst.frustumCulled = false;
    this.scene.add(this.contactDecalInst);

    // 3. Fresnel Hex Shield Aura (max 40 visible shielded/coin-boosted racers)
    const auraGeo = new THREE.IcosahedronGeometry(1.18, 1);
    const auraMat = curvifyMaterial(
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uTime: rigUniforms.uTime },
        vertexShader: /* glsl */ `
          varying vec3 vNormW;
          varying vec3 vViewW;
          void main() {
            vec3 transformed = position;
            vec3 normLocal = normal;
            #ifdef USE_INSTANCING
              normLocal = mat3(instanceMatrix) * normLocal;
            #endif
            #include <project_vertex>
            vNormW = normalize(mat3(modelMatrix) * normLocal);
            vViewW = normalize(cameraPosition - curveWorld.xyz);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uTime;
          varying vec3 vNormW;
          varying vec3 vViewW;
          void main() {
            float fres = pow(1.0 - clamp(abs(dot(normalize(vNormW), normalize(vViewW))), 0.0, 1.0), 2.2);
            float pulse = 0.75 + 0.25 * sin(uTime * 8.0);
            gl_FragColor = vec4(vec3(0.22, 0.85, 1.0) * pulse, fres * 0.75);
          }
        `,
      }),
      'v7_shield_aura'
    );
    this.auraInst = new THREE.InstancedMesh(auraGeo, auraMat, 40);
    this.auraInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.auraInst.frustumCulled = false;
    this.auraInst.count = 0;
    this.scene.add(this.auraInst);

    // 4. Twin Jetpack Thruster Flames (max 80 = 40 racers x 2 nozzles)
    const flameGeo = new THREE.ConeGeometry(0.11, 0.65, 8, 1, true);
    flameGeo.translate(0, -0.32, 0);
    const flameMat = curvifyMaterial(
      new THREE.MeshBasicMaterial({
        color: '#fbbf24',
        transparent: true,
        opacity: 0.88,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
      'v7_jet_flame'
    );
    this.jetFlameInst = new THREE.InstancedMesh(flameGeo, flameMat, 80);
    this.jetFlameInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.jetFlameInst.frustumCulled = false;
    this.jetFlameInst.count = 0;
    this.scene.add(this.jetFlameInst);

    // 5. Coin Boost Ribbon Trails (max 288 quads)
    const trailGeo = new THREE.PlaneGeometry(0.45, 0.9);
    trailGeo.rotateX(-Math.PI / 2);
    const trailMat = curvifyMaterial(
      new THREE.MeshBasicMaterial({
        color: '#38bdf8',
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
      'v7_coin_trail'
    );
    this.trailInst = new THREE.InstancedMesh(trailGeo, trailMat, 288);
    this.trailInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.trailInst.frustumCulled = false;
    this.trailInst.count = 0;
    this.scene.add(this.trailInst);

    // 6. Hero Wave Capes for Top-3 & VIP coin supporters (max 24)
    const capeGeo = new THREE.PlaneGeometry(0.62, 0.92, 4, 6);
    capeGeo.translate(0, -0.46, 0);
    const capeMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        color: '#fbbf24',
        roughness: 0.45,
        side: THREE.DoubleSide,
      }),
      'v7_hero_cape',
      (shader) => {
        shader.uniforms.uCapeTime = rigUniforms.uTime;
        shader.vertexShader =
          `uniform float uCapeTime;\n` +
          shader.vertexShader.replace(
            '#include <begin_vertex>',
            `vec3 transformed = vec3(position);
             float vRatio = clamp(-position.y / 0.92, 0.0, 1.0);
             transformed.z += 0.25 + pow(vRatio, 1.35) * (0.42 + 0.16 * sin(uCapeTime * 11.0 + vRatio * 4.0));`
          );
      }
    );
    this.capeInst = new THREE.InstancedMesh(capeGeo, capeMat, 24);
    this.capeInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.capeInst.frustumCulled = false;
    this.capeInst.count = 0;
    this.scene.add(this.capeInst);
  }

  _initLeaderCrown() {
    // 7. Single merged Golden Crown + Beacon Geometry (1 draw call!)
    const parts = [];
    const ring = new THREE.CylinderGeometry(0.5, 0.38, 0.32, 12);
    ring.translate(0, 0.16, 0);
    parts.push(ring.toNonIndexed());
    const spGeo = new THREE.ConeGeometry(0.13, 0.38, 6);
    for (let s = 0; s < 5; s++) {
      const a = (s * Math.PI * 2) / 5;
      const g = spGeo.toNonIndexed();
      g.translate(Math.cos(a) * 0.35, 0.42, Math.sin(a) * 0.35);
      parts.push(g);
    }
    const haloGeo = new THREE.TorusGeometry(0.92, 0.08, 8, 24);
    haloGeo.rotateX(Math.PI * 0.5);
    haloGeo.translate(0, 0.05, 0);
    parts.push(haloGeo.toNonIndexed());
    const mergedGeo = mergeGeometries(parts, false);
    for (let i = 0; i < parts.length; i++) parts[i].dispose();
    ring.dispose();
    spGeo.dispose();
    haloGeo.dispose();

    const goldMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        color: '#fbbf24',
        emissive: '#f59e0b',
        emissiveIntensity: 0.95,
        metalness: 0.85,
        roughness: 0.16,
      }),
      'v8_leader_crown'
    );
    const crownGroup = new THREE.Group();
    const crown = new THREE.Mesh(mergedGeo, goldMat);
    crown.frustumCulled = false;
    crownGroup.add(crown);

    const beamGeo = new THREE.CylinderGeometry(0.65, 1.25, 11.0, 14, 1, true);
    beamGeo.translate(0, 3.2, 0);
    const beamMat = curvifyMaterial(
      new THREE.MeshBasicMaterial({
        color: '#fbbf24',
        transparent: true,
        opacity: 0.2,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
      'v8_leader_pillar'
    );
    const beamMesh = new THREE.Mesh(beamGeo, beamMat);
    beamMesh.frustumCulled = false;
    crownGroup.add(beamMesh);

    this.scene.add(crownGroup);
    this.leaderCrownGroup = crownGroup;
    this.leaderCrownMesh = crown;
  }

  _initSlots() {
    for (let i = 0; i < MAX_RACERS; i++) {
      const fname = FIRST_NAMES[i % FIRST_NAMES.length];
      const tag = i < FIRST_NAMES.length ? '' : `_${TAGS[Math.floor(i / FIRST_NAMES.length) % TAGS.length]}${i}`;
      const nickname = `${fname}${tag}`;
      const color = JERSEY_PALETTE[i % JERSEY_PALETTE.length];
      const accent = HELMET_ACCENTS[(i * 3) % HELMET_ACCENTS.length];
      const skill = 0.48 + ((i * 37) % 50) / 100;
      const speedBias = 0.94 + ((i * 19) % 17) / 100; // 0.94..1.10
      const laneBias = -6.2 + ((i * 7) % 13) * 1.03;

      this.racers.push({
        slot: i,
        userId: `bot_${i}`,
        username: `bot_${i}`,
        nickname,
        avatarUrl: '',
        isReal: false,
        color,
        accent,
        skill,
        speedBias,
        laneBias,
        meters: 0,
        prevMeters: 0,
        laneX: laneBias,
        prevLaneX: laneBias,
        vx: 0,
        y: 0,
        prevY: 0,
        vy: 0,
        hasFloor: true,
        isGrounded: true,
        gaitPhase: (i * 1.17) % (Math.PI * 2),
        airPose: 0,
        draftT: 0,
        surgeGrace: 0,
        airMinSpeedM: 0,
        tumbleTimer: 0,
        invulnTimer: 0,
        boostTimer: 0,
        shieldTimer: 0,
        hoverTimer: 0,
        coinBoostTimer: 0,
        coinBoostMult: 1.0,
        coinsSpent: 0,
        coinsRecent: 0,
        giftShieldTimer: 0,
        launchTimer: 0,
        launchDuration: 0.56,
        launchStartM: 0,
        launchTargetM: 0,
        launchArcHeight: 3.8,
        spotlightTimer: 0,
        spotlightEmoji: '',
        spotlightLabel: '',
        spotlightColor: '#fbbf24',
        stuckTimer: 0,
        progressAnchorM: 0,
        maxStuckObserved: 0,
        obstacleHits: 0,
        prevRank: i + 1,
        rank: i + 1,
        finishedAt: 0,
        phase: i * 0.77,
        trail: new Float32Array(24), // 12 pairs of (laneX, meters)
        trailHead: 0,
        trailCount: 0,
      });
      this.sortedIndices[i] = i;
    }
  }

  setCrowdSize(count) {
    const clamped = clamp(Math.round(count || 100), 20, MAX_RACERS);
    if (clamped === this.activeCount) return;
    this.activeCount = clamped;
  }

  resetCourse(baseMeters = 0, maxM = 1000) {
    for (let i = 0; i < this.racers.length; i++) {
      const r = this.racers[i];
      const row = Math.floor(i / 10);
      const col = i % 10;
      r.meters = Math.min(maxM, Math.max(0.4, baseMeters + 0.6 + (9 - row) * 0.68));
      r.prevMeters = r.meters;
      r.laneX = clamp(-6.4 + col * 1.42 + ((row % 2) * 0.5 - 0.25), -6.8, 6.8);
      r.prevLaneX = r.laneX;
      r.laneBias = r.laneX;
      r.vx = 0;
      r.y = 0;
      r.prevY = 0;
      r.vy = 0;
      r.hasFloor = true;
      r.isGrounded = true;
      r.airPose = 0;
      r.draftT = 0;
      r.surgeGrace = 0;
      r.airMinSpeedM = 0;
      r.tumbleTimer = 0;
      r.invulnTimer = 0.8;
      r.boostTimer = 0;
      r.shieldTimer = 0;
      r.hoverTimer = 0;
      r.coinBoostTimer = 0;
      r.coinBoostMult = 1.0;
      r.coinsRecent = 0;
      r.giftShieldTimer = 0;
      r.launchTimer = 0;
      r.launchDuration = 0.56;
      r.launchStartM = 0;
      r.launchTargetM = 0;
      r.launchArcHeight = 3.8;
      r.spotlightTimer = 0;
      r.spotlightEmoji = '';
      r.spotlightLabel = '';
      r.spotlightColor = '#fbbf24';
      r.stuckTimer = 0;
      r.progressAnchorM = r.meters;
      r.maxStuckObserved = 0;
      r.obstacleHits = 0;
      r.finishedAt = 0;
      r.prevRank = i + 1;
      r.rank = i + 1;
      r.trailCount = 0;
      r.trailHead = 0;
    }
    this.prevLeaderId = '';
    this.leaderSlot = 0;
    this._resort();
    this.syncInstances(0, 1.0);
  }

  joinOrBoostViewer(ev, totalCoinsSpent = 0, options = {}) {
    const entryMode = options.entryMode || 'comment_or_coin';
    const minEntryCoins = Math.max(1, options.minEntryCoins || 1);
    const isGift = ev.type === 'gift';
    const giftCoins = isGift ? Math.max(1, (ev.coins || 1) * (ev.count || 1)) : 0;

    if (entryMode === 'coins_only' && (!isGift || giftCoins < minEntryCoins)) {
      return { accepted: false, reason: 'coins_only' };
    }

    const uid = ev.user_id || ev.username || `v_${Date.now()}`;
    const nick = (ev.nickname || ev.username || 'İzleyici').trim();

    let racer = null;
    for (let i = 0; i < this.activeCount; i++) {
      if (this.racers[i].userId === uid) {
        racer = this.racers[i];
        break;
      }
    }
    let joinedNew = false;

    if (!racer) {
      let bestBot = null;
      for (let i = this.activeCount - 1; i >= 0; i--) {
        const candidate = this.racers[this.sortedIndices[i]];
        if (!candidate.isReal) {
          bestBot = candidate;
          break;
        }
      }
      if (!bestBot) {
        bestBot = this.racers[this.sortedIndices[this.activeCount - 1]];
      }
      racer = bestBot;
      racer.userId = uid;
      racer.username = ev.username || uid;
      racer.nickname = nick;
      racer.avatarUrl = ev.avatar_url || '';
      racer.isReal = true;
      racer.skill = Math.max(0.86, racer.skill);
      racer.speedBias = Math.max(1.04, racer.speedBias);
      const anchorM = this.getRankMeters(Math.floor(this.activeCount * PACK.anchorPct));
      const packM = Math.max(1.5, anchorM - 2.0 + Math.random() * 4.0);
      if (racer.meters < packM) {
        racer.meters = packM;
        racer.prevMeters = packM;
        racer.progressAnchorM = packM;
        racer.stuckTimer = 0;
      }
      racer.color = isGift ? '#fbbf24' : '#22d3ee';
      racer.accent = '#ffffff';
      joinedNew = true;
    } else {
      racer.nickname = nick;
      if (ev.avatar_url) racer.avatarUrl = ev.avatar_url;
    }

    const prevRank = racer.rank;
    const maxM = options.maxM || 450;
    let tier = 0;
    let launchMeters = 0;
    let giftEmoji = '🪙';
    let giftColor = '#22d3ee';
    if (isGift) {
      racer.coinsSpent += giftCoins;
      racer.coinsRecent = (racer.coinsRecent || 0) + giftCoins;
      racer.giftShieldTimer = Math.max(racer.giftShieldTimer || 0, 8.0);
      racer.surgeGrace = PACK.graceSec;
      const gName = String(ev.gift_name || '');
      const isRose = /rose|gül|gul/i.test(gName) || giftCoins < 5;
      launchMeters = Math.min(18, giftCoins * 5.0);

      if (giftCoins >= 100) {
        tier = 4;
        giftEmoji = '🌌';
        giftColor = '#c084fc';
        racer.coinBoostMult = 2.4;
        racer.coinBoostTimer = Math.max(racer.coinBoostTimer, 10.0);
        racer.shieldTimer = Math.max(racer.shieldTimer, 10.0);
        racer.hoverTimer = Math.max(racer.hoverTimer, 4.5);
      } else if (giftCoins >= 20) {
        tier = 3;
        giftEmoji = '💥';
        giftColor = '#f97316';
        racer.coinBoostMult = Math.max(racer.coinBoostMult, 2.05);
        racer.coinBoostTimer = Math.max(racer.coinBoostTimer, 8.0);
        racer.shieldTimer = Math.max(racer.shieldTimer, 8.0);
        racer.hoverTimer = Math.max(racer.hoverTimer, 3.0);
      } else if (giftCoins >= 5) {
        tier = 2;
        giftEmoji = '⚡';
        giftColor = '#fbbf24';
        racer.coinBoostMult = Math.max(racer.coinBoostMult, 1.7);
        racer.coinBoostTimer = Math.max(racer.coinBoostTimer, 6.0);
        racer.shieldTimer = Math.max(racer.shieldTimer, 5.0);
      } else {
        tier = 1;
        giftEmoji = isRose ? '🌹' : '🪙';
        giftColor = isRose ? '#fb7185' : '#22d3ee';
        racer.coinBoostMult = Math.max(racer.coinBoostMult, 1.45);
        racer.coinBoostTimer = Math.max(racer.coinBoostTimer, 4.0);
        racer.shieldTimer = Math.max(racer.shieldTimer, 2.5);
      }

      racer.launchStartM = racer.meters;
      racer.launchTargetM = Math.min(maxM - 0.5, racer.meters + launchMeters);
      racer.launchDuration = giftCoins >= 20 ? 0.72 : 0.56;
      racer.launchTimer = racer.launchDuration;
      racer.launchArcHeight = giftCoins >= 100 ? 6.0 : giftCoins >= 20 ? 5.0 : giftCoins >= 5 ? 4.4 : 3.8;
      racer.invulnTimer = Math.max(racer.invulnTimer, racer.launchDuration + 0.5);
      racer.tumbleTimer = 0;
      racer.spotlightTimer = 3.2;
      racer.spotlightEmoji = giftEmoji;
      racer.spotlightLabel = `+${Math.round(launchMeters)}m FIRLADI!`;
      racer.spotlightColor = giftColor;

      racer.color = giftColor;
      racer.accent = '#fef08a';
    } else {
      const bonus = ev.type === 'like' ? Math.min(3.5, 1.2 + (ev.count || 1) * 0.12) : 2.2;
      racer.boostTimer = Math.max(racer.boostTimer, bonus);
      if (totalCoinsSpent > 0) racer.coinsSpent = Math.max(racer.coinsSpent, totalCoinsSpent);
    }

    this._resort();
    let liveRank = 1;
    for (let i = 0; i < this.activeCount; i++) {
      if (this.racers[i].meters > racer.meters) liveRank += 1;
    }
    racer.rank = liveRank;
    return {
      accepted: true,
      joinedNew,
      racer,
      prevRank,
      newRank: liveRank,
      tier,
      giftCoins,
      launchMeters,
      giftEmoji,
      giftColor,
    };
  }

  blastRivals(attackerUserId, centerMeters, radiusM = 10.0, pushM = 6.0, maxVictims = 12) {
    let hitCount = 0;
    const victims = [];
    for (let i = 0; i < this.activeCount && hitCount < maxVictims; i++) {
      const r = this.racers[this.sortedIndices[i]];
      if (r.userId === attackerUserId) continue;
      if (r.launchTimer > 0 || r.shieldTimer > 0 || r.invulnTimer > 0) continue;
      if (Math.abs(r.meters - centerMeters) <= radiusM) {
        r.meters = Math.max(0.5, r.meters - pushM);
        r.vy = 13.5 + Math.min(3.5, pushM * 0.35);
        r.y = Math.max(r.y, 0.3);
        r.isGrounded = false;
        r.tumbleTimer = 0.85;
        r.invulnTimer = 1.1;
        r.vx += (r.laneX >= 0 ? 1 : -1) * 5.2;
        hitCount += 1;
        victims.push({ x: r.laneX, meters: r.meters, name: r.nickname });
      }
    }
    return { hitCount, blastCenterM: centerMeters, pushM, victims };
  }

  scatterNear(centerMeters, radiusM = 7.0, pushM = 2.6) {
    let hitCount = 0;
    for (let i = 0; i < this.activeCount; i++) {
      const r = this.racers[i];
      if (Math.abs(r.meters - centerMeters) <= radiusM && r.shieldTimer <= 0 && r.invulnTimer <= 0) {
        r.meters = Math.max(0.5, r.meters - pushM);
        r.vy = 11.5;
        r.isGrounded = false;
        r.tumbleTimer = 0.5;
        r.invulnTimer = 1.0;
        r.vx += (r.laneX >= 0 ? 1 : -1) * 4.5;
        hitCount += 1;
      }
    }
    return hitCount;
  }

  getRankMeters(rankIdx) {
    const idx = Math.min(this.activeCount - 1, Math.max(0, rankIdx));
    const slot = this.sortedIndices[idx] ?? 0;
    return this.racers[slot] ? this.racers[slot].meters : 0;
  }

  _resort() {
    const n = this.activeCount;
    for (let i = 0; i < n; i++) this.sortedIndices[i] = i;
    // Fast native slice sort isn't needed; simple insertion/merge or TypedArray? Array.sort on subview or quick insertion:
    // Because ranks rarely scramble wildly per frame, insertion sort runs in O(N) on almost-sorted array, fallback shell sort:
    for (let gap = n >> 1; gap > 0; gap >>= 1) {
      for (let i = gap; i < n; i++) {
        const temp = this.sortedIndices[i];
        const rt = this.racers[temp];
        let j = i;
        while (j >= gap) {
          const prev = this.racers[this.sortedIndices[j - gap]];
          const better =
            rt.finishedAt > 0 && prev.finishedAt > 0 && rt.finishedAt !== prev.finishedAt
              ? rt.finishedAt < prev.finishedAt
              : rt.meters > prev.meters;
          if (!better) break;
          this.sortedIndices[j] = this.sortedIndices[j - gap];
          j -= gap;
        }
        this.sortedIndices[j] = temp;
      }
    }
    for (let rankIdx = 0; rankIdx < n; rankIdx++) {
      this.racers[this.sortedIndices[rankIdx]].rank = rankIdx + 1;
    }
    this.leaderSlot = this.sortedIndices[0] ?? 0;
  }

  update(dt, elapsed, track, baseSpeed, maxM = 450, particles = null, feverMult = 1.0) {
    let winnerRacer = null;
    let totalWipeouts = 0;
    let lastWipeoutKind = '';
    const GRAVITY = 36.0;
    const n = this.activeCount;

    // 1. Zero-allocation spatial bucketing (2m meter bands, insertion-sorted by laneX) + Slipstream
    const numBuckets = Math.min(this._bucketHead.length, Math.ceil((maxM + 20) * 0.5) + 2);
    this._bucketHead.fill(-1, 0, numBuckets);

    for (let i = 0; i < n; i++) {
      const r = this.racers[i];
      r.prevMeters = r.meters;
      r.prevLaneX = r.laneX;
      r.prevY = r.y;
      if (r.meters >= maxM) continue;
      const key = clamp(Math.floor(r.meters * 0.5), 0, numBuckets - 1);
      this._bucketNext[i] = this._bucketHead[key];
      this._bucketHead[key] = i;
    }

    for (let b = 0; b < numBuckets; b++) {
      let cur = this._bucketHead[b];
      if (cur === -1) continue;
      let count = 0;
      while (cur !== -1) {
        this._bucketItems[count++] = cur;
        cur = this._bucketNext[cur];
      }
      if (count < 2) continue;
      // Insertion sort bucket items by laneX
      for (let i = 1; i < count; i++) {
        const keySlot = this._bucketItems[i];
        const kx = this.racers[keySlot].laneX;
        let j = i - 1;
        while (j >= 0 && this.racers[this._bucketItems[j]].laneX > kx) {
          this._bucketItems[j + 1] = this._bucketItems[j];
          j--;
        }
        this._bucketItems[j + 1] = keySlot;
      }
      for (let i = 0; i < count; i++) {
        const ia = this._bucketItems[i];
        const a = this.racers[ia];
        const limit = Math.min(count, i + 6);
        for (let j = i + 1; j < limit; j++) {
          const bRacer = this.racers[this._bucketItems[j]];
          const dx = bRacer.laneX - a.laneX;
          if (dx >= 0.95) break;
          if (Math.abs(a.y - bRacer.y) < 1.2) {
            const push = (0.95 - dx) * 3.6 * dt;
            a.laneX -= push;
            bRacer.laneX += push;
          }
          // Slipstream draft behind runner right in front
          const dm = a.meters - bRacer.meters;
          if (dm > 0.4 && dm < 2.2) bRacer.draftT = 0.25;
          else if (-dm > 0.4 && -dm < 2.2) a.draftT = 0.25;
        }
      }
    }

    // 2. O(1) Pack Rubber-Banding parameters (computed from previous tick's sorted ranks)
    const anchorIdx = Math.min(n - 1, Math.floor(n * PACK.anchorPct));
    const packAnchorM = this.racers[this.sortedIndices[anchorIdx]].meters;
    const leaderRacer = this.racers[this.leaderSlot];
    const leaderM = leaderRacer ? leaderRacer.meters : 0;
    const release = smoothstep(maxM * 0.845, maxM * 0.89, leaderM); // 380m -> 400m at 450m
    const dragScale = 1.0 - release;
    const catchScale = 1.0 - 0.5 * release;

    for (let i = 0; i < n; i++) {
      const r = this.racers[i];
      if (r.tumbleTimer > 0) r.tumbleTimer = Math.max(0, r.tumbleTimer - dt);
      if (r.invulnTimer > 0) r.invulnTimer = Math.max(0, r.invulnTimer - dt);
      if (r.boostTimer > 0) r.boostTimer = Math.max(0, r.boostTimer - dt);
      if (r.shieldTimer > 0) r.shieldTimer = Math.max(0, r.shieldTimer - dt);
      if (r.hoverTimer > 0) r.hoverTimer = Math.max(0, r.hoverTimer - dt);
      if (r.draftT > 0) r.draftT = Math.max(0, r.draftT - dt);
      if (r.spotlightTimer > 0) r.spotlightTimer = Math.max(0, r.spotlightTimer - dt);
      if (r.giftShieldTimer > 0) r.giftShieldTimer = Math.max(0, r.giftShieldTimer - dt);
      if (r.coinsRecent > 0) r.coinsRecent *= Math.pow(0.5, dt / 22.0);
      if (r.coinBoostTimer > 0) {
        r.coinBoostTimer = Math.max(0, r.coinBoostTimer - dt);
        if (r.coinBoostTimer <= 0) r.coinBoostMult = 1.0;
      } else if (r.surgeGrace > 0) {
        r.surgeGrace = Math.max(0, r.surgeGrace - dt);
      }

      if (r.launchTimer > 0) {
        r.launchTimer = Math.max(0, r.launchTimer - dt);
        const u = 1.0 - r.launchTimer / Math.max(0.1, r.launchDuration);
        const ease = 1.0 - Math.pow(1.0 - u, 3);
        r.meters = Math.min(maxM, r.launchStartM + (r.launchTargetM - r.launchStartM) * ease);
        r.y = Math.sin(u * Math.PI) * r.launchArcHeight;
        r.vy = 0;
        r.isGrounded = false;
        r.airPose = 1;
        r.hasFloor = true;
        r.progressAnchorM = Math.max(r.progressAnchorM, r.meters);
        r.stuckTimer = 0;
        r.gaitPhase += Math.PI * 2 * 4.5 * dt;

        const lastIdx = ((r.trailHead - 1 + 12) % 12) * 2;
        if (r.trailCount === 0 || Math.abs(r.meters - r.trail[lastIdx + 1]) >= 0.4) {
          const pIdx = r.trailHead * 2;
          r.trail[pIdx] = r.laneX;
          r.trail[pIdx + 1] = r.meters;
          r.trailHead = (r.trailHead + 1) % 12;
          if (r.trailCount < 12) r.trailCount += 1;
        }
        if (particles && Math.random() < 0.45) {
          particles.burst(r.laneX, r.y + 0.8, -r.meters * WORLD_SCALE, r.spotlightColor || '#fb7185', 2, 3, 5);
        }
        if (r.meters >= maxM && !r.finishedAt) {
          r.finishedAt = elapsed;
          if (!winnerRacer) winnerRacer = r;
        }
        continue;
      }

      if (r.meters >= maxM) {
        r.meters = maxM;
        if (!r.finishedAt) {
          r.finishedAt = elapsed;
          if (!winnerRacer) winnerRacer = r;
        }
        continue;
      }

      const surge = 0.94 + Math.sin(elapsed * 1.15 + r.phase) * 0.08;
      let coinBoost = r.coinBoostTimer > 0 ? r.coinBoostMult : 1.0;
      let padBoost = r.boostTimer > 0 ? 1.55 : 1.0;
      let hoverBoost = r.hoverTimer > 0 ? 1.25 : 1.0;

      const gap = packAnchorM - r.meters;
      let band = 1.0;
      if (gap > 0) {
        band += PACK.catchMax * smoothstep(PACK.catchStart, PACK.catchFull, gap) * catchScale;
      }
      const isSurging =
        r.coinBoostTimer > 0 ||
        r.boostTimer > 0 ||
        r.hoverTimer > 0 ||
        (!r.isGrounded && r.airMinSpeedM > 0);
      if (gap < 0) {
        const ahead = -gap;
        const allowedLead = r.coinsSpent > 0 ? clamp(2.5 + 1.2 * Math.log10(1 + (r.coinsRecent || 0)), 2.5, 5.2) : 0;
        const breakawayT = smoothstep(5.5 + allowedLead, 11.5 + allowedLead, ahead) * (1.0 - release);
        const dampK = r.coinsSpent > 0 ? 0.68 : 0.92;
        if (breakawayT > 0.001) {
          coinBoost = 1.0 + (coinBoost - 1.0) * (1.0 - breakawayT * dampK);
          padBoost = 1.0 + (padBoost - 1.0) * (1.0 - breakawayT * 0.82);
          hoverBoost = 1.0 + (hoverBoost - 1.0) * (1.0 - breakawayT * 0.82);
        }
        if (!isSurging) {
          const graceFactor = r.surgeGrace > 0 ? 1.0 - r.surgeGrace / PACK.graceSec : 1.0;
          band -= PACK.dragMax * smoothstep(PACK.dragStart, PACK.dragFull, ahead) * dragScale * graceFactor;
        } else if (ahead > 9.5 + allowedLead) {
          band -= 0.16 * smoothstep(9.5 + allowedLead, 14.5 + allowedLead, ahead) * dragScale;
        }
      }
      if (
        !r.isReal &&
        leaderRacer &&
        leaderRacer.giftShieldTimer > 0 &&
        r.meters > leaderRacer.meters - 1.4 &&
        r.meters < leaderRacer.meters + 0.5
      ) {
        band *= 0.86;
      }
      if (r.draftT > 0) band *= 1.05;

      const mult = Math.min(PACK.capMult, band * coinBoost * padBoost * hoverBoost);
      let effSpeed = baseSpeed * r.speedBias * surge * mult * feverMult;
      if (r.tumbleTimer > 0) effSpeed *= 0.25;
      if (!r.isGrounded && r.airMinSpeedM > 0) {
        effSpeed = Math.max(effSpeed, r.airMinSpeedM);
      }

      r.meters = Math.min(maxM, r.meters + effSpeed * dt);
      r.gaitPhase += Math.PI * 2 * (1.6 + 0.28 * effSpeed) * dt;
      if (r.meters >= maxM && !r.finishedAt) {
        r.finishedAt = elapsed;
        if (!winnerRacer) winnerRacer = r;
      }

      // Stuck Watchdog
      if (r.meters >= r.progressAnchorM + 1.5) {
        r.progressAnchorM = r.meters;
        r.stuckTimer = 0;
      } else {
        r.stuckTimer += dt;
        if (r.stuckTimer > r.maxStuckObserved) r.maxStuckObserved = r.stuckTimer;
        if (r.stuckTimer >= 3.5) {
          const safe = track.findSafeRespawn(r.meters + 1.0);
          r.meters = Math.max(r.meters + 0.5, safe.meters);
          r.laneX = 0;
          r.y = 1.5;
          r.vy = 12.0;
          r.isGrounded = false;
          r.airMinSpeedM = Math.max(baseSpeed, 6.0);
          r.invulnTimer = 1.4;
          r.tumbleTimer = 0;
          r.progressAnchorM = r.meters;
          r.stuckTimer = 0;
        }
      }

      const advice = track.getAIAdvice(r.meters, r.laneX, elapsed, r.skill, r.laneBias);
      const steerRate = r.tumbleTimer > 0 ? 2.5 : 8.5;
      r.laneX += (advice.targetLaneX - r.laneX) * Math.min(1, dt * steerRate);
      if (
        !r.isReal &&
        leaderRacer &&
        leaderRacer.meters - r.meters > 0.2 &&
        leaderRacer.meters - r.meters < 2.8 &&
        Math.abs(r.laneX - leaderRacer.laneX) < 1.8
      ) {
        r.laneX += (r.laneX >= leaderRacer.laneX ? 1 : -1) * 2.4 * dt;
      }
      if (r.vx !== 0) {
        r.laneX += r.vx * dt;
        r.vx *= Math.pow(0.05, dt);
        if (Math.abs(r.vx) < 0.05) r.vx = 0;
      }
      r.laneX = clamp(r.laneX, -TRACK_WIDTH * 0.5 + 0.7, TRACK_WIDTH * 0.5 - 0.7);

      const ground = track.sampleGround(r.meters, r.laneX, elapsed);
      r.hasFloor = Boolean(ground.hasFloor);
      if (ground.isBoostPad) {
        r.boostTimer = Math.max(r.boostTimer, 1.5);
      }

      if (r.hoverTimer > 0) {
        r.y += (1.7 - r.y) * Math.min(1, dt * 8);
        r.vy = 0;
        r.isGrounded = false;
      } else if (ground.hasFloor && ground.isJumpPad && r.y <= 0.65) {
        r.vy = 18.5;
        r.y = Math.max(r.y, 0.25);
        r.isGrounded = false;
        r.airMinSpeedM = Math.max(6.4, baseSpeed * 1.35);
      } else {
        if (advice.shouldJump && r.isGrounded) {
          r.vy = 14.5;
          r.isGrounded = false;
          r.airMinSpeedM = Math.max(baseSpeed, 5.2);
        }
        r.vy -= GRAVITY * dt;
        r.y += r.vy * dt;

        if (ground.hasFloor && r.y <= ground.floorY + 0.06 && r.vy <= 0 && r.y >= ground.floorY - 1.6) {
          r.y = ground.floorY;
          r.vy = 0;
          r.isGrounded = true;
          r.airMinSpeedM = 0;
          if (ground.fragileSeg) {
            track.shatterGlass(ground.fragileSeg, ground.fragileCol, particles, elapsed);
            r.isGrounded = false;
          }
        } else if (!ground.hasFloor || r.y > ground.floorY + 0.15) {
          r.isGrounded = false;
        }
      }

      const targetAir = r.isGrounded ? 0 : 1;
      r.airPose += (targetAir - r.airPose) * (1 - Math.exp(-10 * dt));

      // Ring buffer sample for coin boost trail
      if (r.coinBoostTimer > 0 || r.hoverTimer > 0) {
        const lastIdx = ((r.trailHead - 1 + 12) % 12) * 2;
        if (r.trailCount === 0 || Math.abs(r.meters - r.trail[lastIdx + 1]) >= 0.45) {
          const pIdx = r.trailHead * 2;
          r.trail[pIdx] = r.laneX;
          r.trail[pIdx + 1] = r.meters;
          r.trailHead = (r.trailHead + 1) % 12;
          if (r.trailCount < 12) r.trailCount += 1;
        }
      } else if (r.trailCount > 0) {
        r.trailCount = 0;
      }

      if (r.y < -3.5) {
        const safe = track.findSafeRespawn(r.meters);
        r.meters = safe.meters;
        r.laneX = safe.laneX;
        r.vx = 0;
        r.y = 1.4;
        r.vy = 2.0;
        r.isGrounded = false;
        r.tumbleTimer = 0.35;
        r.invulnTimer = 1.6;
        r.stuckTimer = 0;
        r.progressAnchorM = safe.meters;
      } else if (r.invulnTimer <= 0 && r.tumbleTimer <= 0 && r.hoverTimer <= 0) {
        const col = track.checkObstacleCollisions(r.meters, r.laneX, r.y, elapsed);
        if (col.hit) {
          r.obstacleHits += 1;
          totalWipeouts += 1;
          lastWipeoutKind = col.kind;
          if (r.shieldTimer > 0) {
            r.invulnTimer = 0.7;
            if (particles && i < 18) {
              particles.burst(r.laneX, r.y + 1.1, -r.meters * WORLD_SCALE, '#38bdf8', 6);
            }
          } else {
            const safeBack = track.findSafeRespawn(Math.max(1.0, r.meters - col.pushMeters * 0.65));
            r.meters = Math.max(0.8, safeBack.meters);
            r.vx += col.vx || 0;
            r.vy = col.kind === 'bumper' ? 7.5 : 10.5;
            r.isGrounded = false;
            r.tumbleTimer = col.kind === 'bumper' ? 0.22 : 0.48;
            r.invulnTimer = 1.15;
            if (particles && totalWipeouts <= 4) {
              particles.burst(r.laneX, r.y + 1.0, -r.meters * WORLD_SCALE, '#ff3b7f', 8);
            }
          }
        }
      }
    }

    for (let i = 0; i < n; i++) {
      this.racers[i].prevRank = this.racers[i].rank;
    }
    this._resort();
    const curLeader = this.racers[this.leaderSlot];
    let leadChange = null;
    if (curLeader && this.prevLeaderId && curLeader.userId !== this.prevLeaderId && curLeader.meters > 12) {
      leadChange = curLeader;
    }
    if (curLeader) this.prevLeaderId = curLeader.userId;

    if (!this.deferSync) {
      this.syncInstances(elapsed, 1.0);
    }
    return {
      leader: curLeader,
      winner: winnerRacer,
      leadChange,
      wipeouts: totalWipeouts,
      wipeoutKind: lastWipeoutKind,
    };
  }

  syncInstances(elapsed = 0, alpha = 1.0, camCenterM = null) {
    rigUniforms.uTime.value = elapsed;
    const dummy = this._dummy;
    const leader = this.racers[this.leaderSlot];
    const focusM = camCenterM !== null ? camCenterM : leader ? leader.meters : 0;
    const minVisM = focusM - 22;
    const maxVisM = focusM + 52;

    let visN = 0;
    let decalN = 0;
    let auraN = 0;
    let flameN = 0;
    let trailN = 0;
    let capeN = 0;

    for (let i = 0; i < this.activeCount; i++) {
      const r = this.racers[i];
      const interpM = r.prevMeters + (r.meters - r.prevMeters) * alpha;
      if (interpM < minVisM || interpM > maxVisM) continue;

      const interpX = r.prevLaneX + (r.laneX - r.prevLaneX) * alpha;
      const interpY = r.prevY + (r.y - r.prevY) * alpha;
      const wz = -interpM * WORLD_SCALE;
      const tumble = r.tumbleTimer > 0 ? clamp(r.tumbleTimer * 2.0, 0, 1) : 0;
      const boost = r.coinBoostTimer > 0 ? 1.5 : r.boostTimer > 0 ? 0.85 : 0;

      const isChamp = r.rank === 1;
      const tierScale = r.isReal
        ? r.coinsSpent >= 100
          ? 1.32
          : r.coinsSpent >= 20
          ? 1.24
          : r.coinsSpent >= 1
          ? 1.16
          : 1.1
        : 1.0;
      const heroScale = Math.min(1.42, tierScale * (isChamp ? 1.08 : 1.0));
      r.visualScale = heroScale;

      // 1. Progressive Hero Scale Body instance (bots 1.0 -> #1/VIP up to 1.42x)
      dummy.position.set(interpX, interpY, wz);
      dummy.rotation.set(r.tumbleTimer > 0 ? r.tumbleTimer * 10 : 0, 0, clamp(r.vx * 0.05, -0.3, 0.3));
      dummy.scale.setScalar(heroScale);
      dummy.updateMatrix();
      this.bodyInst.setMatrixAt(visN, dummy.matrix);

      this._colorTmp.set(r.color);
      if (!r.isReal) this._colorTmp.lerp(BOT_MUTED_SLATE, 0.14);
      this.bodyInst.setColorAt(visN, this._colorTmp);
      const i3 = visN * 3;
      this._colorTmp.set(r.accent);
      this._accentArray[i3] = this._colorTmp.r;
      this._accentArray[i3 + 1] = this._colorTmp.g;
      this._accentArray[i3 + 2] = this._colorTmp.b;

      const i4 = visN * 4;
      this._animArray[i4] = r.gaitPhase;
      this._animArray[i4 + 1] = r.airPose;
      this._animArray[i4 + 2] = boost;
      this._animArray[i4 + 3] = tumble;
      visN += 1;

      // 2. Ground Contact Shadow + Hero Golden Floor Ring (only over solid deck)
      if (r.hasFloor && interpY > -1.0) {
        const ringBonus = isChamp ? 1.65 : r.isReal ? 1.18 : 1.0;
        const sSize = (1.25 * ringBonus) / (1.0 + Math.max(0, interpY) * 0.45);
        dummy.position.set(interpX, 0.02, wz);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(sSize, 1, sSize);
        dummy.updateMatrix();
        this.contactDecalInst.setMatrixAt(decalN, dummy.matrix);
        const d2 = decalN * 2;
        this._decalArray[d2] = Math.exp(-Math.max(0, interpY) * 0.6);
        this._decalArray[d2 + 1] = isChamp
          ? 2.0 + 0.4 * Math.sin(elapsed * 6.0)
          : r.isReal
          ? r.coinsSpent >= 20
            ? 2.0
            : 1.0
          : 0.0;
        decalN += 1;
      }

      // 3. Fresnel Shield Aura
      if ((r.shieldTimer > 0 || r.coinBoostTimer > 0 || r.launchTimer > 0 || (isChamp && r.coinsSpent > 0)) && auraN < 40) {
        dummy.position.set(interpX, interpY + 1.05 * heroScale, wz);
        dummy.rotation.set(0, elapsed * 2.5, 0);
        dummy.scale.setScalar((r.launchTimer > 0 ? 1.35 : 1.1) * (heroScale / 1.15));
        dummy.updateMatrix();
        this.auraInst.setMatrixAt(auraN++, dummy.matrix);
      }

      // 4. Dual Jetpack Thruster Flames
      if ((r.coinBoostTimer > 0 || r.hoverTimer > 0 || r.boostTimer > 0 || r.launchTimer > 0) && flameN + 1 < 80) {
        const vipMult = isChamp || r.coinsSpent >= 20 ? 1.45 : 1.0;
        const fScale =
          (0.7 + 0.35 * Math.sin(elapsed * 38 + i)) *
          (r.launchTimer > 0 ? 1.75 : r.coinBoostTimer > 0 ? 1.25 : 0.75) *
          vipMult;
        for (let s = -1; s <= 1; s += 2) {
          dummy.position.set(interpX + s * 0.1 * heroScale, interpY + 1.02 * heroScale, wz + 0.28 * heroScale);
          dummy.rotation.set(0.55, 0, 0);
          dummy.scale.set(heroScale * 0.85, fScale, heroScale * 0.85);
          dummy.updateMatrix();
          this.jetFlameInst.setMatrixAt(flameN++, dummy.matrix);
        }
      }

      // 5. Coin Trail Quads
      if (r.trailCount > 1 && trailN < 280) {
        for (let t = 0; t < r.trailCount && trailN < 288; t++) {
          const idx = ((r.trailHead - 1 - t + 12) % 12) * 2;
          const fade = 1 - t / r.trailCount;
          dummy.position.set(r.trail[idx], 0.04, -r.trail[idx + 1] * WORLD_SCALE);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(fade * (isChamp ? 1.35 : 1.0), 1, fade);
          dummy.updateMatrix();
          this.trailInst.setMatrixAt(trailN++, dummy.matrix);
        }
      }

      // 6. Hero Cape for Top-3 or VIP coin supporters
      if ((r.rank <= 3 || r.coinsSpent >= 20) && capeN < 24) {
        dummy.position.set(interpX, interpY + 1.48 * heroScale, wz + 0.24);
        dummy.rotation.set(0.18, 0, 0);
        dummy.scale.setScalar(isChamp ? 1.65 : 1.22);
        dummy.updateMatrix();
        this.capeInst.setMatrixAt(capeN++, dummy.matrix);
      }
    }

    this.bodyInst.count = visN;
    this.bodyInst.instanceMatrix.needsUpdate = true;
    if (this.bodyInst.instanceColor) this.bodyInst.instanceColor.needsUpdate = true;
    this._animAttr.needsUpdate = true;
    this._accentAttr.needsUpdate = true;

    this.contactDecalInst.count = decalN;
    this.contactDecalInst.instanceMatrix.needsUpdate = true;
    this._decalAttr.needsUpdate = true;

    this.auraInst.count = auraN;
    this.auraInst.instanceMatrix.needsUpdate = true;

    this.jetFlameInst.count = flameN;
    this.jetFlameInst.instanceMatrix.needsUpdate = true;

    this.trailInst.count = trailN;
    this.trailInst.instanceMatrix.needsUpdate = true;

    this.capeInst.count = capeN;
    this.capeInst.instanceMatrix.needsUpdate = true;

    if (leader && this.leaderCrownGroup) {
      const lm = leader.prevMeters + (leader.meters - leader.prevMeters) * alpha;
      const lx = leader.prevLaneX + (leader.laneX - leader.prevLaneX) * alpha;
      const ly = leader.prevY + (leader.y - leader.prevY) * alpha;
      const lScale = leader.visualScale || 1.2;
      this.leaderCrownGroup.position.set(lx, ly + 2.35 * lScale + Math.sin(elapsed * 5.0) * 0.12, -lm * WORLD_SCALE);
      this.leaderCrownGroup.rotation.y = elapsed * 2.6;
    }
  }

  getLeader() {
    return this.racers[this.leaderSlot] || this.racers[0];
  }

  getTopStandings(limit = 10) {
    const out = [];
    const n = Math.min(limit, this.activeCount);
    for (let i = 0; i < n; i++) {
      const r = this.racers[this.sortedIndices[i]];
      out.push({
        rank: i + 1,
        rankDelta: r.prevRank > 0 ? r.prevRank - (i + 1) : 0,
        userId: r.userId,
        username: r.username,
        nickname: r.nickname,
        avatarUrl: r.avatarUrl,
        meters: r.meters,
        coinsSpent: r.coinsSpent,
        isReal: r.isReal,
        isBoosted: r.coinBoostTimer > 0 || r.boostTimer > 0,
        color: r.color,
      });
    }
    return out;
  }

  getProjectedBadges(camera, W, H, maxBadges = 8, occupiedRects = null) {
    const out = [];
    const seenIds = new Set();
    const candidates = [];
    const leader = this.racers[this.leaderSlot];
    if (leader) {
      seenIds.add(leader.userId);
      candidates.push(leader);
    }
    for (let i = 0; i < this.activeCount && candidates.length < maxBadges + 6; i++) {
      const r = this.racers[this.sortedIndices[i]];
      if ((r.coinBoostTimer > 0 || r.isReal || i < 5) && !seenIds.has(r.userId)) {
        seenIds.add(r.userId);
        candidates.push(r);
      }
    }

    for (let i = 0; i < candidates.length && out.length < maxBadges; i++) {
      const r = candidates[i];
      this._projVec.set(r.laneX, r.y + 2.85, -r.meters * WORLD_SCALE);
      this._projVec.project(camera);
      if (this._projVec.z >= 1 || this._projVec.z < -1) continue;
      const sx = (this._projVec.x * 0.5 + 0.5) * W;
      const sy = (-this._projVec.y * 0.5 + 0.5) * H;
      if (sx < 105 || sx > 820 || sy < 290 || sy > 1250) continue;

      let blocked = false;
      if (Array.isArray(occupiedRects)) {
        for (let ri = 0; ri < occupiedRects.length; ri++) {
          const rc = occupiedRects[ri];
          if (sx + 58 > rc.x && sx - 58 < rc.x + rc.w && sy + 18 > rc.y && sy - 18 < rc.y + rc.h) {
            blocked = true;
            break;
          }
        }
      }
      if (blocked) continue;

      const overlaps = out.some((p) => Math.abs(p.sx - sx) < 112 && Math.abs(p.sy - sy) < 34);
      if (overlaps) continue;

      out.push({
        userId: r.userId,
        username: r.username,
        avatarUrl: r.avatarUrl,
        name: r.nickname,
        rank: r.rank,
        sx,
        sy,
        isLeader: r.rank === 1,
        isReal: r.isReal,
        boost: r.coinBoostTimer > 0 || r.boostTimer > 0 || r.launchTimer > 0,
      });
    }
    return out;
  }

  getActiveSpotlights(camera, W, H, maxSpots = 3) {
    const spots = [];
    for (let i = 0; i < this.activeCount; i++) {
      const r = this.racers[i];
      if (r.spotlightTimer <= 0) continue;
      spots.push(r);
    }
    spots.sort((a, b) => b.spotlightTimer - a.spotlightTimer);

    const out = [];
    for (let i = 0; i < spots.length && out.length < maxSpots; i++) {
      const r = spots[i];
      this._projVec.set(r.laneX, r.y + 1.4, -r.meters * WORLD_SCALE);
      this._projVec.project(camera);
      if (this._projVec.z >= 1 || this._projVec.z < -1) continue;
      const sx = (this._projVec.x * 0.5 + 0.5) * W;
      const sy = (-this._projVec.y * 0.5 + 0.5) * H;
      if (sx < 40 || sx > 880 || sy < 230 || sy > 1280) continue;
      out.push({
        userId: r.userId,
        name: r.nickname,
        avatarUrl: r.avatarUrl,
        emoji: r.spotlightEmoji || '🪙',
        label: r.spotlightLabel || '+5m FIRLADI!',
        color: r.spotlightColor || '#fb7185',
        timer: r.spotlightTimer,
        sx,
        sy,
      });
    }
    return out;
  }
}
