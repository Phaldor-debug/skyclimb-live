import * as THREE from 'three';
import { WORLD_SCALE } from './track.js';

function hashStr(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededRand(seedStr) {
  let a = hashStr(seedStr || 'rose') || 1337;
  a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export class ImpactDirector {
  constructor(scene, pfpCache, particles) {
    this.scene = scene;
    this.pfpCache = pfpCache;
    this.particles = particles;

    // Active scripted strike (100% deterministic contact!)
    this.activeStrike = null;
    this.queuedStrike = null;
    this.pendingPushMeters = 0;
    this.pendingFloorLimit = 0;
    this.pendingIsBoss = false;
    this.shieldHp = 0;
    this.shieldMaxHp = 18;
    this.popups = []; // 3D world-space popups projected to HUD canvas

    this._buildWeapons();
  }

  _buildWeapons() {
    this.weaponRoot = new THREE.Group();
    this.weaponRoot.visible = false;

    const redGloveMat = new THREE.MeshPhysicalMaterial({ color: '#ef4444', roughness: 0.18, clearcoat: 1.0 });
    const whiteTrimMat = new THREE.MeshPhysicalMaterial({ color: '#f8fafc', roughness: 0.25, clearcoat: 0.7 });
    const yellowMat = new THREE.MeshPhysicalMaterial({ color: '#fbbf24', roughness: 0.22, clearcoat: 0.8 });
    const cyanIceMat = new THREE.MeshPhysicalMaterial({ color: '#38bdf8', roughness: 0.12, clearcoat: 1.0 });
    const pinkCandyMat = new THREE.MeshPhysicalMaterial({ color: '#ec4899', roughness: 0.18, clearcoat: 1.0 });
    const purpleBossMat = new THREE.MeshPhysicalMaterial({
      color: '#9333ea',
      emissive: '#fbbf24',
      emissiveIntensity: 0.35,
      metalness: 0.4,
      roughness: 0.2,
    });

    // Tier 1: Sculpted Spring Boxing Glove (fist + thumb + white cuff + coiled spring rings)
    this.gloveGroup = new THREE.Group();
    const gloveSphere = new THREE.Mesh(new THREE.SphereGeometry(0.66, 18, 16), redGloveMat);
    gloveSphere.scale.set(1.05, 0.92, 1.15);
    const gloveThumb = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 10), redGloveMat);
    gloveThumb.position.set(0.56, -0.06, 0.16);
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.4, 14), whiteTrimMat);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.z = -0.78;
    this.gloveGroup.add(gloveSphere, gloveThumb, cuff);
    const coilGeo = new THREE.TorusGeometry(0.24, 0.065, 8, 16);
    for (let c = 0; c < 3; c++) {
      const coil = new THREE.Mesh(coilGeo, yellowMat);
      coil.position.z = -1.2 - c * 0.42;
      this.gloveGroup.add(coil);
    }

    // Tier 2: Toy Ice Hammer
    this.hammerGroup = new THREE.Group();
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 2.8, 10), yellowMat);
    handle.position.y = 1.4;
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 2.2, 14), cyanIceMat);
    head.rotation.z = Math.PI / 2;
    head.position.y = 2.6;
    this.hammerGroup.add(handle, head);

    // Tier 3: Mega Candy Sledgehammer
    this.megaGroup = new THREE.Group();
    const mHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 3.6, 12), yellowMat);
    mHandle.position.y = 1.8;
    const mHead = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.08, 3.1, 16), pinkCandyMat);
    mHead.rotation.z = Math.PI / 2;
    mHead.position.y = 3.4;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.14, 8, 20), yellowMat);
    ring.rotation.y = Math.PI / 2;
    ring.position.y = 3.4;
    this.megaGroup.add(mHandle, mHead, ring);

    // Tier 4: Titan Boss Anvil
    this.bossGroup = new THREE.Group();
    const anvilBase = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.8, 2.4), purpleBossMat);
    anvilBase.position.y = 0.9;
    const anvilTop = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.9, 2.8), yellowMat);
    anvilTop.position.y = 2.0;
    this.bossGroup.add(anvilBase, anvilTop);

    // Upright PFP Holo-Card above active weapon
    this.pfpMat = new THREE.SpriteMaterial({ map: this.pfpCache.defaultTexture, depthTest: true });
    this.pfpSprite = new THREE.Sprite(this.pfpMat);
    this.pfpSprite.scale.set(0.92, 0.92, 1);
    this.pfpSprite.position.set(0, 1.55, 0);

    // Ground Telegraph Target Ring under EGO
    this.ringMat = new THREE.MeshBasicMaterial({
      color: '#ff3b7f',
      transparent: true,
      opacity: 0.75,
      side: THREE.DoubleSide,
    });
    this.targetRing = new THREE.Mesh(new THREE.RingGeometry(1.0, 1.45, 28), this.ringMat);
    this.targetRing.rotation.x = -Math.PI / 2;
    this.targetRing.visible = false;

    this.weaponRoot.add(this.gloveGroup, this.hammerGroup, this.megaGroup, this.bossGroup, this.pfpSprite);
    this.scene.add(this.weaponRoot);
    this.scene.add(this.targetRing);
  }

  reset() {
    this.activeStrike = null;
    this.queuedStrike = null;
    this.pendingPushMeters = 0;
    this.pendingFloorLimit = 0;
    this.pendingIsBoss = false;
    this.shieldHp = 0;
    this.shieldMaxHp = 18;
    this.popups.length = 0;
    this.pfpMat.map = this.pfpCache.defaultTexture;
    this.weaponRoot.visible = false;
    this.targetRing.visible = false;
  }

  clearActiveStrikes() {
    this.activeStrike = null;
    this.queuedStrike = null;
    this.pendingPushMeters = 0;
    this.pendingIsBoss = false;
    this.weaponRoot.visible = false;
    this.targetRing.visible = false;
  }

  cancelPendingPush() {
    this.pendingPushMeters = 0;
    this.pendingIsBoss = false;
  }

  redactKeys(keys) {
    if (!keys || !keys.length) return;
    const keySet = new Set(keys.map((k) => String(k).toLowerCase()));
    if (this.activeStrike) {
      const uid = String(this.activeStrike.userId || '').toLowerCase();
      const nick = String(this.activeStrike.nickname || '').toLowerCase();
      if (keySet.has(uid) || keySet.has(nick)) {
        this.activeStrike.nickname = 'Gizli İzleyici';
        this.activeStrike.avatarUrl = '';
        this.pfpMat.map = this.pfpCache.defaultTexture;
      }
    }
  }

  grantShield(amount, maxCap = 24.0) {
    this.shieldHp = Math.min(maxCap, Math.max(this.shieldHp + amount * 0.45, amount));
    this.shieldMaxHp = Math.max(this.shieldMaxHp, this.shieldHp);
    if (this.pendingPushMeters > 0) {
      this.pendingPushMeters = Math.max(0, this.pendingPushMeters - amount);
    }
  }

  getPreviewDropMeters() {
    if (!this.activeStrike || this.activeStrike.contacted) return 0;
    return this.activeStrike.totalDrop;
  }

  computeDeterministicDrop(ev, currentMeters, config) {
    const maxM = config.tower_height_meters || 100;
    const ratio = Math.max(0, Math.min(1, currentMeters / maxM));
    const r = seededRand(ev.event_id || `${ev.user_id}_${ev.gift_name}_${Math.floor(currentMeters * 10)}`);
    const baseMin = config.base_rose_drop_min || 2.0;
    const baseMax = config.base_rose_drop_max || 15.0;
    const perUnit = baseMin + (baseMax - baseMin) * ratio * (0.45 + 0.55 * r);
    const count = Math.max(1, ev.count || 1);
    const power = ev.power || 1.0;
    const effCount = count <= 5 ? count : 5 + Math.sqrt(count - 5) * 3.2;
    return Math.max(1.0, perUnit * power * effCount);
  }

  scheduleSabotage(ev, engine) {
    if (engine.runner.state === 'CELEBRATE') return;

    const isBoss = ev.effect === 'earthquake_boss';
    const count = Math.max(1, ev.count || 1);
    const drop = this.computeDeterministicDrop(ev, engine.runner.meters, engine.config);
    const tier = isBoss || count >= 100 ? 4 : count >= 25 ? 3 : ev.effect === 'sabotage_big' || count >= 5 ? 2 : 1;

    // Coalesce into active windup strike if not yet contacted!
    if (this.activeStrike && !this.activeStrike.contacted) {
      this.activeStrike.totalCount += count;
      this.activeStrike.totalDrop += drop;
      this.activeStrike.isBoss = this.activeStrike.isBoss || isBoss;
      this.activeStrike.isBig = this.activeStrike.isBig || ev.effect === 'sabotage_big';
      this.activeStrike.isHazard = this.activeStrike.isHazard && Boolean(ev.isHazard);
      this.activeStrike.nickname = ev.nickname || this.activeStrike.nickname;
      this.activeStrike.avatarUrl = ev.avatar_url || this.activeStrike.avatarUrl;
      this.activeStrike.userId = ev.user_id || this.activeStrike.userId;
      this.activeStrike.tier = Math.max(
        this.activeStrike.tier,
        this.activeStrike.isBoss || this.activeStrike.totalCount >= 100
          ? 4
          : this.activeStrike.totalCount >= 25
          ? 3
          : this.activeStrike.isBig || this.activeStrike.totalCount >= 5
          ? 2
          : 1
      );
      return;
    }

    // Follow-up gift while previous strike is in rebound: queue next visible strike (or coalesce into queuedStrike)
    if (this.activeStrike && this.activeStrike.contacted) {
      if (!this.queuedStrike) {
        this.queuedStrike = {
          timer: 0,
          contactTime: tier === 4 ? 0.22 : 0.17,
          doneTime: tier === 4 ? 0.72 : 0.58,
          contacted: false,
          tier,
          totalCount: count,
          totalDrop: drop,
          isBoss,
          isBig: ev.effect === 'sabotage_big',
          isHazard: Boolean(ev.isHazard),
          nickname: ev.nickname || 'İzleyici',
          avatarUrl: ev.avatar_url || '',
          userId: ev.user_id || 'anon',
        };
      } else {
        this.queuedStrike.totalCount += count;
        this.queuedStrike.totalDrop += drop;
        this.queuedStrike.isBoss = this.queuedStrike.isBoss || isBoss;
        this.queuedStrike.isBig = this.queuedStrike.isBig || ev.effect === 'sabotage_big';
        this.queuedStrike.isHazard = this.queuedStrike.isHazard && Boolean(ev.isHazard);
        if (!ev.isHazard || this.queuedStrike.isHazard) {
          this.queuedStrike.nickname = ev.nickname || this.queuedStrike.nickname;
          this.queuedStrike.avatarUrl = ev.avatar_url || this.queuedStrike.avatarUrl;
          this.queuedStrike.userId = ev.user_id || this.queuedStrike.userId;
        }
        this.queuedStrike.tier = Math.max(this.queuedStrike.tier, tier);
      }
      return;
    }

    this.activeStrike = {
      timer: 0,
      contactTime: tier === 4 ? 0.26 : tier === 3 ? 0.23 : 0.21,
      doneTime: tier === 4 ? 0.82 : 0.68,
      contacted: false,
      tier,
      totalCount: count,
      totalDrop: drop,
      isBoss,
      isBig: ev.effect === 'sabotage_big',
      isHazard: Boolean(ev.isHazard),
      nickname: ev.nickname || 'İzleyici',
      avatarUrl: ev.avatar_url || '',
      userId: ev.user_id || 'anon',
    };

    this._positionWindupWeapon(this.activeStrike, engine.runner, -engine.runner.meters * WORLD_SCALE, 0);
    if (engine.audio) engine.audio.playTelegraph(ev.effect || 'sabotage_small');
  }

  _applyFollowUpStrike(ev, drop, tier, isBoss, engine) {
    const synthStrike = {
      tier,
      totalCount: Math.max(1, ev.count || 1),
      totalDrop: drop,
      isBoss,
      isBig: ev.effect === 'sabotage_big',
      isHazard: Boolean(ev.isHazard),
      nickname: ev.nickname || 'İzleyici',
      avatarUrl: ev.avatar_url || '',
      userId: ev.user_id || 'anon',
    };
    this._executeGuaranteedContact(synthStrike, engine);
  }

  spawnPopup(runner, text, color = '#ff3b7f', size = 32) {
    this.popups.push({
      x: runner.root.position.x + (Math.random() - 0.5) * 0.6,
      y: runner.root.position.y + 2.35,
      z: runner.root.position.z,
      vy: 1.8,
      text,
      color,
      size,
      life: 1.15,
      maxLife: 1.15,
    });
    if (this.popups.length > 14) this.popups.shift();
  }

  resolveInstant(engine) {
    if (engine.runner.state === 'CELEBRATE') {
      this.clearActiveStrikes();
      return;
    }
    if (this.activeStrike && !this.activeStrike.contacted) {
      this._executeGuaranteedContact(this.activeStrike, engine);
      this.activeStrike.contacted = true;
    }
    if (this.queuedStrike) {
      this._executeGuaranteedContact(this.queuedStrike, engine);
      this.queuedStrike = null;
    }
    this.activeStrike = null;
    this.weaponRoot.visible = false;
    this.targetRing.visible = false;
    if (this.pendingPushMeters > 0) {
      const floor = this.pendingIsBoss
        ? this.pendingFloorLimit
        : Math.max(this.pendingFloorLimit, engine.checkpointMeters || 0);
      const before = engine.runner.meters;
      engine.runner.meters = Math.max(floor, before - this.pendingPushMeters);
      this.pendingPushMeters = 0;
      this.pendingIsBoss = false;
    }
  }

  _positionWindupWeapon(st, runner, rz, prog) {
    this.weaponRoot.visible = true;
    this.gloveGroup.visible = st.tier === 1;
    this.hammerGroup.visible = st.tier === 2;
    this.megaGroup.visible = st.tier === 3;
    this.bossGroup.visible = st.tier === 4;

    this.pfpMat.map = st.isHazard
      ? this.pfpCache.defaultTexture
      : this.pfpCache.getTexture(st.avatarUrl, st.userId || st.nickname);
    this.pfpSprite.position.set(0, st.tier >= 3 ? 3.25 : st.tier === 2 ? 3.05 : 1.55, 0);

    const yBase = Math.max(0, runner.y || 0);
    this.targetRing.visible = true;
    this.targetRing.position.set(runner.root.position.x, 0.06, rz);
    this.targetRing.scale.setScalar(1.42 - prog * 0.42);
    this.ringMat.color.set(st.tier === 4 ? '#fbbf24' : st.tier === 2 ? '#38bdf8' : '#ff3b7f');
    this.weaponRoot.scale.setScalar(1.12);

    if (st.tier === 1) {
      const xOff = -1.85 + prog * 1.65;
      const zOff = -3.2 + prog * 2.4;
      this.weaponRoot.position.set(runner.root.position.x + xOff, yBase + 1.32, rz + zOff);
      this.weaponRoot.rotation.set(0, 0.35 * (1 - prog), 0);
    } else if (st.tier === 2 || st.tier === 3) {
      this.weaponRoot.position.set(runner.root.position.x - 0.5 * (1 - prog), yBase + 1.05, rz - 1.0);
      this.weaponRoot.rotation.set(-1.4 + prog * 1.4, 0, -0.25 * (1 - prog));
    } else {
      this.weaponRoot.position.set(runner.root.position.x, yBase + (1 - prog) * 6.5 + 0.45, rz - 0.6);
      this.weaponRoot.rotation.set(0, 0, 0);
    }
  }

  update(dt, engine) {
    const runner = engine.runner;
    const rz = -runner.meters * WORLD_SCALE;

    for (let i = this.popups.length - 1; i >= 0; i--) {
      const p = this.popups[i];
      p.life -= dt;
      p.y += p.vy * dt;
      if (p.life <= 0) this.popups.splice(i, 1);
    }

    if (runner.state === 'CELEBRATE') {
      this.clearActiveStrikes();
      return;
    }

    // Drain continuous guaranteed knockback stream
    if (this.pendingPushMeters > 0) {
      const floor = this.pendingIsBoss
        ? this.pendingFloorLimit
        : Math.max(this.pendingFloorLimit, engine.checkpointMeters || 0);
      const vPush = Math.max(12, Math.min(48, 12 + 0.55 * this.pendingPushMeters));
      const step = Math.min(this.pendingPushMeters, vPush * dt);
      const nextM = Math.max(floor, runner.meters - step);
      runner.meters = nextM;
      this.pendingPushMeters -= step;
      if (nextM <= floor + 0.01) {
        this.pendingPushMeters = 0;
        this.pendingIsBoss = false;
      }
    }

    if (!this.activeStrike && this.queuedStrike) {
      this.activeStrike = this.queuedStrike;
      this.queuedStrike = null;
      this._positionWindupWeapon(this.activeStrike, runner, rz, 0);
    }

    if (!this.activeStrike) {
      this.weaponRoot.visible = false;
      this.targetRing.visible = false;
      return;
    }

    const st = this.activeStrike;
    st.timer += dt;

    if (!st.contacted) {
      const prog = Math.min(1, st.timer / st.contactTime);
      this._positionWindupWeapon(st, runner, rz, prog);

      if (st.timer >= st.contactTime) {
        st.contacted = true;
        this.targetRing.visible = false;
        this._executeGuaranteedContact(st, engine);
      }
    } else {
      const fadeP = Math.min(1, (st.timer - st.contactTime) / (st.doneTime - st.contactTime));
      this.weaponRoot.position.set(runner.root.position.x, 1.35 + fadeP * 0.65, rz - 1.05);
      this.weaponRoot.scale.setScalar(Math.max(0.01, 1.12 * (1 - fadeP * 0.55)));
      if (st.timer >= st.doneTime) {
        this.activeStrike = null;
        this.weaponRoot.visible = false;
        this.weaponRoot.scale.setScalar(1);
        if (this.queuedStrike) {
          this.activeStrike = this.queuedStrike;
          this.queuedStrike = null;
          this._positionWindupWeapon(this.activeStrike, runner, rz, 0);
        }
      }
    }
  }

  _executeGuaranteedContact(st, engine) {
    const runner = engine.runner;
    if (runner.state === 'CELEBRATE') return;

    const drop = st.totalDrop;
    let pushDrop = drop;

    if (this.shieldHp > 0 && !(st.isBoss && engine.config.boss_pierces_shield)) {
      const absorbed = Math.min(this.shieldHp, drop);
      this.shieldHp -= absorbed;
      pushDrop = drop - absorbed;
      runner.shieldFlashTimer = 0.28;
      this.particles.burst(runner.root.position.x, 1.4, runner.root.position.z, '#38bdf8', 22, 10);

      if (this.shieldHp <= 0.05) {
        this.shieldHp = 0;
        this.spawnPopup(runner, '💥 KALKAN KIRILDI!', '#fbbf24', 34);
        engine.hud.pushBanner('💥 KALKAN KIRILDI!', `${st.nickname} kalkanı parçaladı!`, st.avatarUrl, st.userId, '#fbbf24', 2.0, 3);
        if (pushDrop <= 0.05) {
          if (engine.audio) engine.audio.playHit('sabotage_big');
          return;
        }
      } else {
        this.spawnPopup(runner, `🛡️ -${absorbed.toFixed(1)}m (${Math.ceil(this.shieldHp)}m)`, '#38bdf8', 28);
        if (engine.audio) engine.audio.playShieldDeflect();
        if (pushDrop <= 0.05) return;
      }
    }

    let floorLimit = engine.checkpointMeters;
    if (st.isBoss && engine.checkpointMeters >= engine.config.checkpoint_interval) {
      floorLimit = Math.max(0, engine.checkpointMeters - engine.config.checkpoint_interval);
      engine.checkpointMeters = floorLimit;
    }

    const effectiveBefore = Math.max(floorLimit, runner.meters - this.pendingPushMeters);
    const targetAfter = Math.max(floorLimit, effectiveBefore - pushDrop);
    const actualLost = effectiveBefore - targetAfter;

    if (actualLost <= 0.08) {
      const msg = engine.checkpointMeters > 0 ? 'CHECKPOINT KORUDU! 🔒' : 'BAŞLANGIÇ KORUDU! 🛡️';
      this.spawnPopup(runner, msg, '#10b981', 27);
      this.particles.burst(runner.root.position.x, 1.2, runner.root.position.z, '#10b981', 16);
      if (engine.audio) engine.audio.playShieldDeflect();
      return;
    }

    // 100% GUARANTEED KNOCKBACK!
    this.pendingFloorLimit = floorLimit;
    this.pendingIsBoss = this.pendingIsBoss || Boolean(st.isBoss);
    this.pendingPushMeters += actualLost;
    if (st.isBig) runner.freezeTimer = Math.max(runner.freezeTimer, 1.8);

    const kbDur = Math.max(0.38, Math.min(0.88, 0.36 + actualLost * 0.02));
    runner.triggerKnockback(kbDur);

    engine.hitStopTimer = st.isBoss ? 0.065 : st.tier >= 3 ? 0.05 : 0.04;
    engine.addTrauma(st.isBoss ? 0.85 : st.tier >= 3 ? 0.65 : 0.42);
    engine.fovImpulse = -9.0;
    if (st.isBoss) engine.trackRollTarget = (Math.random() < 0.5 ? -1 : 1) * 0.12;

    const hitColor = st.isBoss ? '#fbbf24' : st.isBig ? '#38bdf8' : '#ff3b7f';
    this.particles.burst(runner.root.position.x, 1.3, runner.root.position.z, hitColor, st.tier >= 3 ? 34 : 20, 11);

    const countTag = st.totalCount > 1 ? ` x${st.totalCount}` : '';
    this.spawnPopup(runner, `-${actualLost.toFixed(1)}m POW! 💥`, hitColor, st.tier >= 3 ? 38 : 32);

    const hitAtMeters = Number(effectiveBefore.toFixed(1));
    if (!st.isHazard) {
      engine.lastFall = {
        meters: hitAtMeters,
        by_nickname: st.nickname,
        user_id: st.userId || '',
        lost_meters: Number(actualLost.toFixed(1)),
      };

      if (actualLost >= 7.0 || hitAtMeters >= engine.config.tower_height_meters * 0.8) {
        engine.recordScar({
          meters: hitAtMeters,
          side: runner.laneX < 0 ? -1 : 1,
          user_id: st.userId || 'anon',
          nickname: st.nickname,
          lost_meters: Number(actualLost.toFixed(1)),
          avatar_url: st.avatarUrl || '',
          timestamp: Date.now() / 1000,
        });
      }

      if (hitAtMeters >= engine.config.tower_height_meters * 0.85) {
        engine.ego.reactToEvent('hit', st.nickname, engine.config, engine.audio);
        engine.hud.pushBanner(
          `🎯 KESKİN NİŞANCI: ${st.nickname}!`,
          `${hitAtMeters}m'de -${actualLost.toFixed(1)}m GERİ ATTI!`,
          st.avatarUrl,
          st.userId,
          '#fbbf24',
          2.6,
          4
        );
        engine.recordHighlight('sniper_fall', `${hitAtMeters}m'de ${st.nickname} VURDU 💀`, `-${actualLost.toFixed(1)}m geri düşüş!`, 95, st.nickname, st.userId);
      } else {
        engine.ego.reactToEvent('hit', st.nickname, engine.config, engine.audio);
        engine.hud.pushBanner(
          `${st.nickname}${countTag} VURDU! 💥`,
          `-${actualLost.toFixed(1)}m geri fırladı!`,
          st.avatarUrl,
          st.userId,
          hitColor,
          2.1,
          st.isBoss ? 4 : 2
        );
      }
    }

    if (engine.audio) engine.audio.playHit(st.isBoss ? 'earthquake_boss' : st.isBig ? 'sabotage_big' : 'sabotage_small');
  }
}
