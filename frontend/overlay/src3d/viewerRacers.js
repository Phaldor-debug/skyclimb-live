import * as THREE from 'three';
import { WORLD_SCALE } from './track.js';

const BOT_POOL = [
  { userId: 'bot_ayse', nickname: 'Ayşe 😈', color: '#38bdf8', skill: 0.72, speedBias: 1.04 },
  { userId: 'bot_mert', nickname: 'Mert 🔥', color: '#fbbf24', skill: 0.82, speedBias: 1.08 },
  { userId: 'bot_zeynep', nickname: 'Zeynep ✨', color: '#a855f7', skill: 0.65, speedBias: 0.99 },
  { userId: 'bot_kaan', nickname: 'Kaan 🎮', color: '#10b981', skill: 0.76, speedBias: 1.03 },
  { userId: 'bot_selin', nickname: 'Selin 🌸', color: '#06b6d4', skill: 0.68, speedBias: 1.01 },
  { userId: 'bot_efekan', nickname: 'Efekan ⚡', color: '#fb7185', skill: 0.86, speedBias: 1.1 },
  { userId: 'bot_tuna', nickname: 'Tuna 🚀', color: '#f97316', skill: 0.74, speedBias: 1.02 },
  { userId: 'bot_ela', nickname: 'Ela 💎', color: '#22d3ee', skill: 0.79, speedBias: 1.05 },
];

export class ViewerRacerSwarm {
  constructor(scene, pfpCache) {
    this.scene = scene;
    this.pfpCache = pfpCache;
    this.racers = [];
    this._projVec = new THREE.Vector3();

    const bodyGeo = new THREE.CapsuleGeometry(0.42, 0.54, 8, 16);
    const visorGeo = new THREE.SphereGeometry(0.32, 12, 10);
    const footGeo = new THREE.BoxGeometry(0.24, 0.16, 0.34);
    const visorMat = new THREE.MeshPhysicalMaterial({ color: '#091128', roughness: 0.08, clearcoat: 1.0 });
    const footMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.3 });

    for (let i = 0; i < 8; i++) {
      const bot = BOT_POOL[i];
      const root = new THREE.Group();
      const bodyMat = new THREE.MeshPhysicalMaterial({
        color: bot.color,
        roughness: 0.25,
        clearcoat: 0.85,
      });
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      body.position.y = 0.88;
      body.castShadow = true;

      const visor = new THREE.Mesh(visorGeo, visorMat);
      visor.position.set(0, 1.16, -0.2);
      visor.scale.set(1.0, 0.72, 0.86);

      const footL = new THREE.Mesh(footGeo, footMat);
      footL.position.set(-0.18, 0.1, 0);
      const footR = new THREE.Mesh(footGeo, footMat);
      footR.position.set(0.18, 0.1, 0);

      const pfpMat = new THREE.SpriteMaterial({
        map: this.pfpCache.getTexture('', bot.nickname),
        depthTest: true,
      });
      const badge = new THREE.Sprite(pfpMat);
      badge.scale.set(0.54, 0.54, 1);
      badge.position.set(0, 1.85, 0);

      root.add(body, visor, footL, footR, badge);
      this.scene.add(root);

      const laneBias = ((i % 4) - 1.5) * 1.45;
      this.racers.push({
        slot: i,
        userId: bot.userId,
        username: bot.userId,
        nickname: bot.nickname,
        avatarUrl: '',
        isReal: false,
        color: bot.color,
        skill: bot.skill,
        speedBias: bot.speedBias,
        laneBias,
        meters: 1.5 + i * 0.85,
        laneX: laneBias,
        y: 0,
        vy: 0,
        isGrounded: true,
        tumbleTimer: 0,
        boostTimer: 0,
        phase: i * 1.3,
        root,
        bodyMat,
        footL,
        footR,
        pfpMat,
      });
    }
  }

  resetCourse(egoMeters = 0) {
    for (let i = 0; i < this.racers.length; i++) {
      const r = this.racers[i];
      r.meters = Math.max(0.5, egoMeters + (i - 3) * 0.95);
      r.laneX = r.laneBias;
      r.y = 0;
      r.vy = 0;
      r.isGrounded = true;
      r.tumbleTimer = 0;
      r.boostTimer = 0;
      r.root.rotation.set(0, 0, 0);
      r.root.position.set(r.laneX, 0, -r.meters * WORLD_SCALE);
    }
  }

  resetTextures() {
    for (let i = 0; i < this.racers.length; i++) {
      const r = this.racers[i];
      r.pfpMat.map = this.pfpCache.defaultTexture;
    }
  }

  redactKeys(keys) {
    if (!keys || !keys.length) return;
    const keySet = new Set(keys.map((k) => String(k).toLowerCase()));
    for (let i = 0; i < this.racers.length; i++) {
      const r = this.racers[i];
      if (
        keySet.has(String(r.userId || '').toLowerCase()) ||
        keySet.has(String(r.username || '').toLowerCase()) ||
        keySet.has(String(r.nickname || '').toLowerCase())
      ) {
        const bot = BOT_POOL[i % BOT_POOL.length];
        r.isReal = false;
        r.userId = bot.userId;
        r.username = bot.userId;
        r.nickname = bot.nickname;
        r.avatarUrl = '';
        r.pfpMat.map = this.pfpCache.defaultTexture;
      }
    }
  }

  joinOrBoostViewer(ev, egoMeters) {
    if (!ev || !ev.user_id || ev.user_id === 'anon') return;
    let slot = this.racers.find((r) => r.isReal && r.userId === ev.user_id);
    if (!slot) {
      // Replace first available bot, or furthest trailing racer
      slot = this.racers.find((r) => !r.isReal);
      if (!slot) {
        slot = this.racers.slice().sort((a, b) => a.meters - b.meters)[0];
      }
      slot.isReal = true;
      slot.userId = ev.user_id;
      slot.username = ev.username || ev.user_id;
      slot.nickname = ev.nickname || ev.username || 'İzleyici';
      slot.avatarUrl = ev.avatar_url || '';
      slot.meters = Math.max(0.5, egoMeters - 1.5 + Math.random() * 2.5);
      slot.tumbleTimer = 0;
      slot.pfpMat.map = this.pfpCache.getTexture(slot.avatarUrl, slot.userId);
    } else if (ev.avatar_url) {
      slot.avatarUrl = ev.avatar_url;
      slot.pfpMat.map = this.pfpCache.getTexture(slot.avatarUrl, slot.userId);
    }

    if (ev.type === 'like' || ev.chat_action === 'community_hop' || ev.effect === 'rescue_jetpack') {
      slot.boostTimer = Math.max(slot.boostTimer, 2.8);
    } else {
      slot.boostTimer = Math.max(slot.boostTimer, 1.4);
    }
  }

  scatterNear(centerMeters, radiusMeters = 5.0, pushMeters = 2.6, particles = null) {
    for (let i = 0; i < this.racers.length; i++) {
      const r = this.racers[i];
      if (Math.abs(r.meters - centerMeters) <= radiusMeters) {
        r.meters = Math.max(0.5, r.meters - pushMeters);
        r.tumbleTimer = 0.65;
        r.vy = 9.0;
        r.isGrounded = false;
        if (particles) {
          particles.burst(r.laneX, r.y + 1.0, -r.meters * WORLD_SCALE, '#fbbf24', 10, 7);
        }
      }
    }
  }

  update(dt, elapsed, track, egoMeters, baseSpeed, maxM, particles) {
    let winner = null;
    for (let i = 0; i < this.racers.length; i++) {
      const r = this.racers[i];
      if (r.boostTimer > 0) r.boostTimer = Math.max(0, r.boostTimer - dt);

      // Update PFP texture when async upload arrives
      if (r.isReal) {
        const tex = this.pfpCache.getTexture(r.avatarUrl, r.nickname || r.userId);
        if (r.pfpMat.map !== tex) r.pfpMat.map = tex;
      }

      if (r.tumbleTimer > 0) {
        r.tumbleTimer -= dt;
        r.vy -= 28 * dt;
        r.y = Math.max(0, r.y + r.vy * dt);
        r.root.rotation.x += dt * 11;
        r.root.position.set(r.laneX, r.y, -r.meters * WORLD_SCALE);
        continue;
      }
      r.root.rotation.x = 0;

      // Rubber-banding keeps pack lively around camera while leaving finish competitive
      let packScale = r.speedBias;
      if (r.meters < egoMeters - 7) packScale *= 1.32;
      else if (r.meters > egoMeters + 10 && r.meters < maxM - 10) packScale *= 0.8;
      if (r.boostTimer > 0) packScale *= 1.45;

      const adv = track.getAIAdvice(r.meters, r.laneX, elapsed, r.skill, r.laneBias);
      r.laneX += (adv.targetLaneX - r.laneX) * Math.min(1, dt * 6.5);
      r.meters = Math.min(maxM, r.meters + baseSpeed * packScale * dt);

      if (adv.shouldJump && r.isGrounded) {
        r.vy = 13.0;
        r.isGrounded = false;
      }

      r.vy -= 32 * dt;
      r.y += r.vy * dt;
      const ground = track.sampleGround(r.meters, r.laneX);
      if (ground.fragileSeg && r.y <= 0.15) {
        track.shatterGlass(ground.fragileSeg, particles);
      }
      if (ground.hasFloor && !ground.fragileSeg && r.y <= ground.floorY + 0.05 && r.vy <= 0) {
        r.y = ground.floorY;
        r.vy = 0;
        r.isGrounded = true;
        if (ground.isJumpPad) {
          r.vy = 15.6;
          r.isGrounded = false;
        }
      } else if (!ground.hasFloor || r.y > ground.floorY + 0.08) {
        r.isGrounded = false;
      }

      if (r.y < -2.4) {
        r.meters = Math.max(0.5, r.meters - 2.6);
        r.y = 1.8;
        r.vy = 4.0;
        r.tumbleTimer = 0.45;
      }

      const col = track.checkObstacleCollisions(r.meters, r.laneX, r.y, elapsed);
      if (col.hit) {
        r.meters = Math.max(0.5, r.meters - col.pushMeters);
        r.tumbleTimer = 0.55;
        r.vy = 8.5;
        r.isGrounded = false;
        if (particles) {
          particles.burst(r.laneX, r.y + 0.8, -r.meters * WORLD_SCALE, '#ff3b7f', 10, 7);
        }
      }

      const stride = Math.sin(elapsed * 15 + r.phase) * 0.45;
      r.footL.position.z = stride;
      r.footR.position.z = -stride;
      r.root.rotation.z = Math.sin(elapsed * 15 + r.phase) * 0.1;
      r.root.position.set(r.laneX, Math.max(-2.6, r.y), -r.meters * WORLD_SCALE);

      if (r.meters >= maxM - 0.1 && !winner) {
        winner = r;
      }
    }
    return winner;
  }

  getStandings(egoMeters, egoName = 'EGO') {
    const all = [
      { name: egoName, meters: egoMeters, isEgo: true, color: '#ff477e', isReal: true },
      ...this.racers.map((r) => ({
        name: r.nickname,
        meters: r.meters,
        isEgo: false,
        color: r.color,
        isReal: r.isReal,
      })),
    ];
    all.sort((a, b) => b.meters - a.meters);
    return all.slice(0, 3);
  }

  getProjectedBadges(camera, W, H, egoMeters) {
    const out = [];
    for (let i = 0; i < this.racers.length; i++) {
      const r = this.racers[i];
      if (r.meters < egoMeters - 1.5 || r.meters > egoMeters + 16) continue;
      this._projVec.set(r.laneX, Math.max(0, r.y) + 2.65, -r.meters * WORLD_SCALE).project(camera);
      if (this._projVec.z >= 1) continue;
      const sx = (this._projVec.x * 0.5 + 0.5) * W;
      const sy = (-this._projVec.y * 0.5 + 0.5) * H;
      if (sx < 110 || sx > 850 || sy < 490 || sy > 1250) continue;
      out.push({
        sx,
        sy,
        name: r.nickname,
        color: r.color,
        isReal: r.isReal,
        boost: r.boostTimer > 0,
      });
      if (out.length >= 4) break;
    }
    return out;
  }
}
