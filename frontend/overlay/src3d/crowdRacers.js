import * as THREE from 'three';
import { curvifyMaterial, makeCurvedDepthMaterial } from './curvedWorld.js';
import { WORLD_SCALE, TRACK_WIDTH } from './track.js';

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

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

export class CrowdRacerSystem {
  constructor(scene, pfpCache = null, crowdSize = 100) {
    this.scene = scene;
    this.pfpCache = pfpCache;
    this.MAX_RACERS = MAX_RACERS;
    this.activeCount = clamp(crowdSize || 100, 20, MAX_RACERS);

    this.racers = [];
    this.sortedIndices = [];
    this.leaderSlot = 0;
    this.prevLeaderId = '';
    this._projVec = new THREE.Vector3();
    this._dummy = new THREE.Object3D();
    this._colorTmp = new THREE.Color();
    this._sharedDepthMat = makeCurvedDepthMaterial();

    this._initInstancedMeshes();
    this._initLeaderCrown();
    this._initSlots();
    this.resetCourse(0);
  }

  _initInstancedMeshes() {
    const torsoGeo = new THREE.CapsuleGeometry(0.36, 0.56, 6, 12);
    const headGeo = new THREE.SphereGeometry(0.3, 10, 8);
    const visorGeo = new THREE.BoxGeometry(0.44, 0.16, 0.22);
    const legGeo = new THREE.CapsuleGeometry(0.12, 0.34, 4, 8);
    const auraGeo = new THREE.SphereGeometry(0.95, 12, 10);

    const torsoMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.36, metalness: 0.12 }),
      'v6_crowd_torso'
    );
    const headMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.28, metalness: 0.15 }),
      'v6_crowd_head'
    );
    const visorMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.12, metalness: 0.6 }),
      'v6_crowd_visor'
    );
    const legMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.45, metalness: 0.05 }),
      'v6_crowd_leg'
    );
    const auraMat = curvifyMaterial(
      new THREE.MeshBasicMaterial({
        color: '#ffffff',
        transparent: true,
        opacity: 0.26,
        depthWrite: false,
      }),
      'v6_crowd_aura'
    );

    this.torsoInst = new THREE.InstancedMesh(torsoGeo, torsoMat, MAX_RACERS);
    this.headInst = new THREE.InstancedMesh(headGeo, headMat, MAX_RACERS);
    this.visorInst = new THREE.InstancedMesh(visorGeo, visorMat, MAX_RACERS);
    this.legLInst = new THREE.InstancedMesh(legGeo, legMat, MAX_RACERS);
    this.legRInst = new THREE.InstancedMesh(legGeo, legMat, MAX_RACERS);
    this.auraInst = new THREE.InstancedMesh(auraGeo, auraMat, MAX_RACERS);

    const allInst = [
      this.torsoInst,
      this.headInst,
      this.visorInst,
      this.legLInst,
      this.legRInst,
      this.auraInst,
    ];
    for (let i = 0; i < allInst.length; i++) {
      const m = allInst[i];
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      m.frustumCulled = false;
      m.count = this.activeCount;
      if (i === 0 || i === 1) {
        m.castShadow = true;
        m.customDepthMaterial = this._sharedDepthMat;
      }
      this.scene.add(m);
    }
  }

  _initLeaderCrown() {
    const grp = new THREE.Group();
    const goldMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        color: '#fbbf24',
        emissive: '#f59e0b',
        emissiveIntensity: 0.75,
        metalness: 0.75,
        roughness: 0.18,
      }),
      'v6_leader_crown'
    );
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.36, 0.28, 12), goldMat);
    grp.add(ring);
    const spGeo = new THREE.ConeGeometry(0.12, 0.34, 6);
    for (let s = 0; s < 5; s++) {
      const a = (s * Math.PI * 2) / 5;
      const sp = new THREE.Mesh(spGeo, goldMat);
      sp.position.set(Math.cos(a) * 0.32, 0.28, Math.sin(a) * 0.32);
      grp.add(sp);
    }
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.52, 8.0, 10, 1, true),
      curvifyMaterial(
        new THREE.MeshBasicMaterial({
          color: '#fbbf24',
          transparent: true,
          opacity: 0.16,
          side: THREE.DoubleSide,
          depthWrite: false,
        }),
        'v6_leader_beam'
      )
    );
    beam.position.y = 4.0;
    grp.add(beam);
    grp.frustumCulled = false;
    this.scene.add(grp);
    this.leaderCrownGroup = grp;
  }

  _initSlots() {
    for (let i = 0; i < MAX_RACERS; i++) {
      const fname = FIRST_NAMES[i % FIRST_NAMES.length];
      const tag = i < FIRST_NAMES.length ? '' : `_${TAGS[Math.floor(i / FIRST_NAMES.length) % TAGS.length]}${i}`;
      const nickname = `${fname}${tag}`;
      const color = JERSEY_PALETTE[i % JERSEY_PALETTE.length];
      const skill = 0.45 + ((i * 37) % 52) / 100; // 0.45..0.96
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
        skill,
        speedBias,
        laneBias,
        meters: 0,
        laneX: laneBias,
        vx: 0,
        y: 0,
        vy: 0,
        isGrounded: true,
        airMinSpeedM: 0,
        tumbleTimer: 0,
        invulnTimer: 0,
        boostTimer: 0,
        shieldTimer: 0,
        hoverTimer: 0,
        coinBoostTimer: 0,
        coinBoostMult: 1.0,
        coinsSpent: 0,
        stuckTimer: 0,
        progressAnchorM: 0,
        maxStuckObserved: 0,
        obstacleHits: 0,
        prevRank: i + 1,
        rank: i + 1,
        finishedAt: 0,
        phase: i * 0.77,
      });
      this.sortedIndices.push(i);
      this._setSlotColors(i, color, '#fde68a', '#38bdf8');
    }
  }

  _setSlotColors(slot, jerseyHex, helmetHex, auraHex) {
    this._colorTmp.set(jerseyHex);
    this.torsoInst.setColorAt(slot, this._colorTmp);
    this._colorTmp.set(helmetHex);
    this.headInst.setColorAt(slot, this._colorTmp);
    this._colorTmp.set(auraHex);
    this.auraInst.setColorAt(slot, this._colorTmp);
    if (this.torsoInst.instanceColor) this.torsoInst.instanceColor.needsUpdate = true;
    if (this.headInst.instanceColor) this.headInst.instanceColor.needsUpdate = true;
    if (this.auraInst.instanceColor) this.auraInst.instanceColor.needsUpdate = true;
  }

  setCrowdSize(count) {
    const clamped = clamp(Math.round(count || 100), 20, MAX_RACERS);
    if (clamped === this.activeCount) return;
    this.activeCount = clamped;
    this.torsoInst.count = clamped;
    this.headInst.count = clamped;
    this.visorInst.count = clamped;
    this.legLInst.count = clamped;
    this.legRInst.count = clamped;
    this.auraInst.count = clamped;
  }

  resetCourse(baseMeters = 0, maxM = 1000) {
    for (let i = 0; i < this.racers.length; i++) {
      const r = this.racers[i];
      const row = Math.floor(i / 10);
      const col = i % 10;
      r.meters = Math.min(maxM, Math.max(0.4, baseMeters + 0.6 + (9 - row) * 0.68));
      r.laneX = clamp(-6.4 + col * 1.42 + ((row % 2) * 0.5 - 0.25), -6.8, 6.8);
      r.laneBias = r.laneX;
      r.vx = 0;
      r.y = 0;
      r.vy = 0;
      r.isGrounded = true;
      r.airMinSpeedM = 0;
      r.tumbleTimer = 0;
      r.invulnTimer = 0.8;
      r.boostTimer = 0;
      r.shieldTimer = 0;
      r.hoverTimer = 0;
      r.coinBoostTimer = 0;
      r.coinBoostMult = 1.0;
      r.stuckTimer = 0;
      r.progressAnchorM = r.meters;
      r.maxStuckObserved = 0;
      r.obstacleHits = 0;
      r.finishedAt = 0;
      r.prevRank = i + 1;
      r.rank = i + 1;
    }
    this.prevLeaderId = '';
    this.leaderSlot = 0;
    this._resort();
    this.syncInstances(0);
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

    let racer = this.racers.slice(0, this.activeCount).find((r) => r.userId === uid);
    let joinedNew = false;

    if (!racer) {
      // Replace a trailing/mid-pack bot first, or lowest-meter bot
      let bestBot = null;
      for (let i = this.activeCount - 1; i >= 0; i--) {
        const candidate = this.racers[this.sortedIndices[i] ?? i];
        if (!candidate.isReal) {
          bestBot = candidate;
          break;
        }
      }
      if (!bestBot) {
        bestBot = this.racers.slice(0, this.activeCount).reduce((a, b) => (a.meters <= b.meters ? a : b));
      }
      racer = bestBot;
      racer.userId = uid;
      racer.username = ev.username || uid;
      racer.nickname = nick;
      racer.avatarUrl = ev.avatar_url || '';
      racer.isReal = true;
      racer.skill = Math.max(0.84, racer.skill);
      racer.speedBias = Math.max(1.03, racer.speedBias);
      // Place joining viewer cleanly near the mid-front pack so they're visible right away!
      const leaderM = this.racers[this.leaderSlot]?.meters || 10;
      const packM = Math.max(1.5, leaderM - 6.0 - Math.random() * 6.0);
      if (racer.meters < packM) {
        racer.meters = packM;
        racer.progressAnchorM = packM;
        racer.stuckTimer = 0;
      }
      this._setSlotColors(racer.slot, isGift ? '#fbbf24' : '#22d3ee', '#ffffff', isGift ? '#fbbf24' : '#38bdf8');
      joinedNew = true;
    } else {
      racer.nickname = nick;
      if (ev.avatar_url) racer.avatarUrl = ev.avatar_url;
    }

    const prevRank = racer.rank;
    let tier = 0;
    if (isGift) {
      racer.coinsSpent += giftCoins;
      if (giftCoins >= 100) {
        tier = 4;
        racer.coinBoostMult = 2.4;
        racer.coinBoostTimer = Math.max(racer.coinBoostTimer, 10.0);
        racer.shieldTimer = Math.max(racer.shieldTimer, 10.0);
        racer.hoverTimer = Math.max(racer.hoverTimer, 4.5);
        racer.y = Math.max(racer.y, 1.8);
      } else if (giftCoins >= 20) {
        tier = 3;
        racer.coinBoostMult = Math.max(racer.coinBoostMult, 2.05);
        racer.coinBoostTimer = Math.max(racer.coinBoostTimer, 8.0);
        racer.shieldTimer = Math.max(racer.shieldTimer, 8.0);
        racer.hoverTimer = Math.max(racer.hoverTimer, 3.0);
        racer.y = Math.max(racer.y, 1.4);
      } else if (giftCoins >= 5) {
        tier = 2;
        racer.coinBoostMult = Math.max(racer.coinBoostMult, 1.7);
        racer.coinBoostTimer = Math.max(racer.coinBoostTimer, 6.0);
        racer.shieldTimer = Math.max(racer.shieldTimer, 5.0);
      } else {
        tier = 1;
        racer.coinBoostMult = Math.max(racer.coinBoostMult, 1.45);
        racer.coinBoostTimer = Math.max(racer.coinBoostTimer, 4.0);
        racer.shieldTimer = Math.max(racer.shieldTimer, 2.5);
      }
      this._setSlotColors(racer.slot, '#f59e0b', '#fef08a', tier >= 3 ? '#fbbf24' : '#38bdf8');
    } else {
      const bonus = ev.type === 'like' ? Math.min(3.5, 1.2 + (ev.count || 1) * 0.12) : 2.2;
      racer.boostTimer = Math.max(racer.boostTimer, bonus);
      if (totalCoinsSpent > 0) racer.coinsSpent = Math.max(racer.coinsSpent, totalCoinsSpent);
    }

    this._resort();
    return {
      accepted: true,
      joinedNew,
      racer,
      prevRank,
      newRank: racer.rank,
      tier,
      giftCoins,
    };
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

  _resort() {
    this.sortedIndices.length = this.activeCount;
    for (let i = 0; i < this.activeCount; i++) {
      this.sortedIndices[i] = i;
    }
    this.sortedIndices.sort((ia, ib) => {
      const a = this.racers[ia];
      const b = this.racers[ib];
      if (a.finishedAt > 0 && b.finishedAt > 0 && a.finishedAt !== b.finishedAt) {
        return a.finishedAt - b.finishedAt;
      }
      return b.meters - a.meters;
    });
    for (let rankIdx = 0; rankIdx < this.activeCount; rankIdx++) {
      const r = this.racers[this.sortedIndices[rankIdx]];
      r.rank = rankIdx + 1;
    }
    this.leaderSlot = this.sortedIndices[0] ?? 0;
  }

  update(dt, elapsed, track, baseSpeed, maxM = 450, particles = null, feverMult = 1.0) {
    let winnerRacer = null;
    let totalWipeouts = 0;
    let lastWipeoutKind = '';
    const GRAVITY = 36.0;

    // Lightweight O(N) spatial separation per 4m meter bucket so 100+ racers spread naturally
    const buckets = new Map();
    for (let i = 0; i < this.activeCount; i++) {
      const r = this.racers[i];
      if (r.meters >= maxM) continue;
      const key = Math.floor(r.meters * 0.5);
      let arr = buckets.get(key);
      if (!arr) {
        arr = [];
        buckets.set(key, arr);
      }
      arr.push(r);
    }
    for (const arr of buckets.values()) {
      if (arr.length < 2) continue;
      for (let i = 0; i < arr.length; i++) {
        const a = arr[i];
        const limit = Math.min(arr.length, i + 6);
        for (let j = i + 1; j < limit; j++) {
          const b = arr[j];
          const dx = a.laneX - b.laneX;
          if (Math.abs(dx) < 0.85 && Math.abs(a.y - b.y) < 1.1) {
            const push = (dx >= 0 ? 1 : -1) * (0.9 - Math.abs(dx)) * 3.5 * dt;
            a.laneX += push;
            b.laneX -= push;
          }
        }
      }
    }

    for (let i = 0; i < this.activeCount; i++) {
      const r = this.racers[i];
      if (r.tumbleTimer > 0) r.tumbleTimer = Math.max(0, r.tumbleTimer - dt);
      if (r.invulnTimer > 0) r.invulnTimer = Math.max(0, r.invulnTimer - dt);
      if (r.boostTimer > 0) r.boostTimer = Math.max(0, r.boostTimer - dt);
      if (r.shieldTimer > 0) r.shieldTimer = Math.max(0, r.shieldTimer - dt);
      if (r.hoverTimer > 0) r.hoverTimer = Math.max(0, r.hoverTimer - dt);
      if (r.coinBoostTimer > 0) {
        r.coinBoostTimer = Math.max(0, r.coinBoostTimer - dt);
        if (r.coinBoostTimer <= 0) r.coinBoostMult = 1.0;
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
      const coinBoost = r.coinBoostTimer > 0 ? r.coinBoostMult : 1.0;
      const padBoost = r.boostTimer > 0 ? 1.55 : 1.0;
      const hoverBoost = r.hoverTimer > 0 ? 1.25 : 1.0;
      let effSpeed = baseSpeed * r.speedBias * surge * coinBoost * padBoost * hoverBoost * feverMult;
      if (r.tumbleTimer > 0) effSpeed *= 0.25;
      if (!r.isGrounded && r.airMinSpeedM > 0) {
        effSpeed = Math.max(effSpeed, r.airMinSpeedM);
      }

      r.meters = Math.min(maxM, r.meters + effSpeed * dt);
      if (r.meters >= maxM && !r.finishedAt) {
        r.finishedAt = elapsed;
        if (!winnerRacer) winnerRacer = r;
      }

      // Stuck Watchdog — impossible to get stuck anywhere on course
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
      if (r.vx !== 0) {
        r.laneX += r.vx * dt;
        r.vx *= Math.pow(0.05, dt);
        if (Math.abs(r.vx) < 0.05) r.vx = 0;
      }
      r.laneX = clamp(r.laneX, -TRACK_WIDTH * 0.5 + 0.7, TRACK_WIDTH * 0.5 - 0.7);

      const ground = track.sampleGround(r.meters, r.laneX, elapsed);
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

      // Void Fall Recovery -> guaranteed solid deck respawn!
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

    // Update ranking & detect lead change every frame
    for (let i = 0; i < this.activeCount; i++) {
      this.racers[i].prevRank = this.racers[i].rank;
    }
    this._resort();
    const curLeader = this.racers[this.leaderSlot];
    let leadChange = null;
    if (curLeader && this.prevLeaderId && curLeader.userId !== this.prevLeaderId && curLeader.meters > 12) {
      leadChange = curLeader;
    }
    if (curLeader) this.prevLeaderId = curLeader.userId;

    this.syncInstances(elapsed);
    return {
      leader: curLeader,
      winner: winnerRacer,
      leadChange,
      wipeouts: totalWipeouts,
      wipeoutKind: lastWipeoutKind,
    };
  }

  syncInstances(elapsed = 0) {
    const dummy = this._dummy;
    for (let i = 0; i < this.activeCount; i++) {
      const r = this.racers[i];
      const wz = -r.meters * WORLD_SCALE;
      const bounce = r.isGrounded ? Math.abs(Math.sin(elapsed * 14 + r.phase)) * 0.14 : 0;
      const baseY = r.y + bounce;
      const pitch = r.tumbleTimer > 0 ? r.tumbleTimer * 10 : r.boostTimer > 0 || r.coinBoostTimer > 0 ? -0.18 : 0.08;
      const roll = r.tumbleTimer > 0 ? Math.sin(r.tumbleTimer * 18) * 0.6 : clamp(r.vx * 0.05, -0.35, 0.35);

      // 1. Torso
      dummy.position.set(r.laneX, baseY + 0.88, wz);
      dummy.rotation.set(pitch, 0, roll);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      this.torsoInst.setMatrixAt(i, dummy.matrix);

      // 2. Head / Helmet
      dummy.position.set(r.laneX, baseY + 1.48, wz);
      dummy.rotation.set(pitch * 0.6, 0, roll * 0.6);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      this.headInst.setMatrixAt(i, dummy.matrix);

      // 3. Visor facing forward (-Z)
      dummy.position.set(r.laneX, baseY + 1.49, wz - 0.22);
      dummy.rotation.set(pitch * 0.6, 0, roll * 0.6);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      this.visorInst.setMatrixAt(i, dummy.matrix);

      // 4 & 5. Animated Running Stride Legs
      const stride = r.isGrounded ? Math.sin(elapsed * 15 + r.phase) * 0.58 : 0.38;
      dummy.position.set(r.laneX - 0.17, baseY + 0.32, wz + Math.sin(stride) * 0.15);
      dummy.rotation.set(stride, 0, roll * 0.3);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      this.legLInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(r.laneX + 0.17, baseY + 0.32, wz - Math.sin(stride) * 0.15);
      dummy.rotation.set(-stride, 0, roll * 0.3);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      this.legRInst.setMatrixAt(i, dummy.matrix);

      // 6. Shield / Coin Boost Aura Bubble
      const hasAura = r.shieldTimer > 0 || r.coinBoostTimer > 0;
      dummy.position.set(r.laneX, baseY + 0.95, wz);
      dummy.rotation.set(0, elapsed * 2.0, 0);
      dummy.scale.setScalar(hasAura ? 1.05 : 0.0001);
      dummy.updateMatrix();
      this.auraInst.setMatrixAt(i, dummy.matrix);
    }

    this.torsoInst.instanceMatrix.needsUpdate = true;
    this.headInst.instanceMatrix.needsUpdate = true;
    this.visorInst.instanceMatrix.needsUpdate = true;
    this.legLInst.instanceMatrix.needsUpdate = true;
    this.legRInst.instanceMatrix.needsUpdate = true;
    this.auraInst.instanceMatrix.needsUpdate = true;

    const leader = this.racers[this.leaderSlot];
    if (leader && this.leaderCrownGroup) {
      this.leaderCrownGroup.position.set(
        leader.laneX,
        leader.y + 2.25 + Math.sin(elapsed * 5.0) * 0.12,
        -leader.meters * WORLD_SCALE
      );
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

  getProjectedBadges(camera, W, H, maxBadges = 6) {
    const out = [];
    const seenIds = new Set();
    const candidates = [];
    for (let i = 0; i < Math.min(5, this.activeCount); i++) {
      const r = this.racers[this.sortedIndices[i]];
      if (!seenIds.has(r.userId)) {
        seenIds.add(r.userId);
        candidates.push(r);
      }
    }
    for (let i = 0; i < this.activeCount && candidates.length < maxBadges + 4; i++) {
      const r = this.racers[this.sortedIndices[i]];
      if (r.isReal && !seenIds.has(r.userId)) {
        seenIds.add(r.userId);
        candidates.push(r);
      }
    }

    for (let i = 0; i < candidates.length && out.length < maxBadges; i++) {
      const r = candidates[i];
      this._projVec.set(r.laneX, r.y + 2.15, -r.meters * WORLD_SCALE);
      this._projVec.project(camera);
      if (this._projVec.z >= 1 || this._projVec.z < -1) continue;
      const sx = (this._projVec.x * 0.5 + 0.5) * W;
      const sy = (-this._projVec.y * 0.5 + 0.5) * H;
      if (sx < 85 || sx > 855 || sy < 490 || sy > 1220) continue;
      if (sx > 620 && sy < 710) continue; // Keep clear of Top-10 leaderboard
      if (sx < 530 && sy > 1155) continue; // Keep clear of chat toast & commentator bar
      // Avoid vertical badge collisions
      const overlaps = out.some((p) => Math.abs(p.sx - sx) < 95 && Math.abs(p.sy - sy) < 28);
      if (overlaps) continue;
      out.push({
        name: r.nickname,
        rank: r.rank,
        sx,
        sy,
        isLeader: r.rank === 1,
        isReal: r.isReal,
        boost: r.coinBoostTimer > 0 || r.boostTimer > 0,
      });
    }
    return out;
  }
}
