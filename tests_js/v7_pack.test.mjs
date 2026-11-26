import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';

function installDomStub() {
  const noop = () => {};
  const ctxStub = {
    clearRect: noop,
    fillRect: noop,
    strokeRect: noop,
    beginPath: noop,
    moveTo: noop,
    lineTo: noop,
    closePath: noop,
    arc: noop,
    clip: noop,
    drawImage: noop,
    fill: noop,
    stroke: noop,
    save: noop,
    restore: noop,
    fillText: noop,
    roundRect: noop,
    createLinearGradient: () => ({ addColorStop: noop }),
  };
  globalThis.document = {
    createElement: () => ({
      width: 128,
      height: 128,
      getContext: () => ctxStub,
    }),
  };
}

installDomStub();

const { buildRacerLOD0Geometry, buildRacerLOD1ShadowGeometry } = await import('../frontend/overlay/src3d/racerRig.js');
const { PfpTextureCache } = await import('../frontend/overlay/src3d/textures.js');
const { TrackSystem } = await import('../frontend/overlay/src3d/track.js');
const { CrowdRacerSystem } = await import('../frontend/overlay/src3d/crowdRacers.js');
const { getZoneState } = await import('../frontend/overlay/src3d/theme.js');

function triCount(geo) {
  if (geo.index) return geo.index.count / 3;
  return geo.getAttribute('position').count / 3;
}

test('V7 RacerRig triangle budget and CrowdRacerSystem draw-call object count', () => {
  const lod0 = buildRacerLOD0Geometry();
  const lod1 = buildRacerLOD1ShadowGeometry();
  const tris0 = triCount(lod0);
  const tris1 = triCount(lod1);

  assert.ok(tris0 >= 400 && tris0 <= 1700, `LOD0 tris must be 400..1700 (got ${tris0})`);
  assert.ok(tris1 > 0 && tris1 <= 350, `LOD1 shadow tris must be <= 350 (got ${tris1})`);

  const scene = new THREE.Scene();
  const pfpCache = new PfpTextureCache();
  pfpCache._fetchAndQueue = async () => {};
  const crowd = new CrowdRacerSystem(scene, pfpCache, 150);
  assert.ok(scene.children.length <= 10, `CrowdRacerSystem must stay <= 10 scene objects (got ${scene.children.length})`);
});

test('V7 SKY_GAP geometry matches floor sampling invariants at exact boundaries', () => {
  const scene = new THREE.Scene();
  const pfpCache = new PfpTextureCache();
  pfpCache._fetchAndQueue = async () => {};
  const track = new TrackSystem(scene, pfpCache, { burst: () => {} });
  track.buildCourse(20261126, 450, 90);

  const gapSeg = track.segments.find((s) => s.type === 'SKY_GAP');
  assert.ok(gapSeg, 'SKY_GAP segment must exist');

  assert.equal(track.sampleGround(gapSeg.startM + 6.39, 0).hasFloor, true, 'before gap lip must have floor');
  assert.equal(track.sampleGround(gapSeg.startM + 6.41, 0).hasFloor, false, 'inside gap start must be open void');
  assert.equal(track.sampleGround(gapSeg.startM + 9.99, 0).hasFloor, false, 'inside gap end must be open void');
  assert.equal(track.sampleGround(gapSeg.startM + 10.01, 0).hasFloor, true, 'landing deck after gap must have floor');
});

test('V7 150-racer pack keeps dense camera window, tight 390m sprint & responsive Tier-3 coin overtake', () => {
  const scene = new THREE.Scene();
  const pfpCache = new PfpTextureCache();
  pfpCache._fetchAndQueue = async () => {};
  const particles = { burst: () => {}, confetti: () => {} };
  const track = new TrackSystem(scene, pfpCache, particles);
  const crowd = new CrowdRacerSystem(scene, pfpCache, 150);

  track.buildCourse(20261126, 450, 90);
  crowd.resetCourse(0);

  const dt = 1 / 60;
  let elapsed = 0;
  const baseSpeed = 450 / 90;
  const windowCounts = [];
  let top10SpreadAt390 = null;

  let climberStartRank = null;
  let climberBestRank = 999;
  let climberBoostTick = -1;

  for (let tick = 0; tick < 6000; tick++) {
    elapsed += dt;
    const leader = crowd.getLeader();
    const leaderM = leader ? leader.meters : 0;
    const zoneState = getZoneState(leaderM, 'auto', 450);
    track.update(leaderM, 0, 450, 90, zoneState, null, [], elapsed, dt);
    crowd.update(dt, elapsed, track, baseSpeed, 450, particles, 1.0);

    if (tick % 60 === 0 && leaderM >= 20 && leaderM <= 380) {
      let inWin = 0;
      for (let i = 0; i < crowd.activeCount; i++) {
        const m = crowd.racers[i].meters;
        if (m >= leaderM - 18 && m <= leaderM + 0.5) inWin += 1;
      }
      windowCounts.push(inWin);
    }

    if (top10SpreadAt390 === null && leaderM >= 390) {
      const top10 = crowd.getTopStandings(10);
      top10SpreadAt390 = top10[0].meters - top10[9].meters;
    }

    // Place a named viewer around mid-pack early, then trigger Tier-3 coin gift mid-race
    if (tick === 600) {
      crowd.joinOrBoostViewer(
        { type: 'comment', user_id: 'tier3_climber', username: 'climber', nickname: 'T3_Climber', coins: 0, count: 1 },
        0
      );
      const r = crowd.racers.find((x) => x.userId === 'tier3_climber');
      if (r) r.meters = Math.max(0, leaderM - 14);
    }
    if (tick === 1800) {
      const target = crowd.racers.find((x) => x.userId === 'tier3_climber');
      assert.ok(target, 'climber must exist before Tier-3 gift');
      target.meters = Math.max(2, leaderM - 13);
      let rank = 1;
      for (let i = 0; i < crowd.activeCount; i++) {
        if (crowd.racers[i].meters > target.meters) rank += 1;
      }
      climberStartRank = rank;
      climberBoostTick = tick;
      crowd.joinOrBoostViewer(
        { type: 'gift', user_id: 'tier3_climber', username: 'climber', nickname: 'T3_Climber', coins: 50, count: 1 },
        50
      );
    }
    if (climberBoostTick > 0 && tick <= climberBoostTick + 360) {
      const target = crowd.racers.find((x) => x.userId === 'tier3_climber');
      let rank = 1;
      for (let i = 0; i < crowd.activeCount; i++) {
        if (crowd.racers[i].meters > target.meters) rank += 1;
      }
      if (rank < climberBestRank) climberBestRank = rank;
    }
  }

  assert.ok(windowCounts.length >= 10, `expected >= 10 pack samples (got ${windowCounts.length})`);
  const sorted = [...windowCounts].sort((a, b) => a - b);
  const p10 = sorted[Math.floor(sorted.length * 0.1)];
  const median = sorted[Math.floor(sorted.length * 0.5)];

  assert.ok(p10 >= 18, `pack p10 inside [leader-18m, leader] must be >= 18 (got ${p10})`);
  assert.ok(median >= 22, `pack median inside [leader-18m, leader] must be >= 22 (got ${median})`);
  assert.ok(top10SpreadAt390 !== null && top10SpreadAt390 <= 14, `390m Top-10 spread must be <= 14m (got ${top10SpreadAt390?.toFixed(2)})`);

  const rankGain = climberStartRank - climberBestRank;
  assert.ok(
    rankGain >= 10 || climberBestRank <= 3,
    `Tier-3 gift must climb >= 10 ranks or hit Top 3 within 6s (start=${climberStartRank}, best=${climberBestRank})`
  );
});

test('V7.1 road remains visible behind camera/trailing runners, 1 Rose launches +5m & blastRivals knocks rivals back', () => {
  const scene = new THREE.Scene();
  const pfpCache = new PfpTextureCache();
  pfpCache._fetchAndQueue = async () => {};
  const particles = { burst: () => {}, confetti: () => {} };
  const track = new TrackSystem(scene, pfpCache, particles);
  const crowd = new CrowdRacerSystem(scene, pfpCache, 100);

  track.buildCourse(20261126, 450, 90);
  crowd.resetCourse(0);

  // Road rear-cull invariant matching V8 Hero-Chase camera: segments in [160, 224] must remain visible when meters=180
  const zoneState = getZoneState(180, 'auto', 450);
  track.update(180, 90, 450, 90, zoneState, null, [], 10, 1 / 60);
  const rearSegs = track.segments.filter((s) => s.endM >= 160 && s.startM <= 224);
  assert.ok(rearSegs.length >= 3, 'expected segments overlapping [160, 224]');
  assert.equal(
    rearSegs.every((s) => s.grp.visible === true),
    true,
    'road behind visible trailing runners ([160, 224]) must stay visible'
  );

  // 1 Rose (1 coin) launches sender +5m forward via ballistic arc within 0.65s
  crowd.resetCourse(40, 450);
  for (let i = 0; i < crowd.activeCount; i++) {
    crowd.racers[i].invulnTimer = 0;
    crowd.racers[i].shieldTimer = 0;
  }
  const roseJoin = crowd.joinOrBoostViewer(
    { type: 'gift', user_id: 'rose_sender', username: 'rose_user', nickname: 'RoseHero', gift_name: 'Rose', coins: 1, count: 1 },
    1,
    { maxM: 450 }
  );
  assert.equal(roseJoin.accepted, true);
  assert.equal(roseJoin.launchMeters, 5);
  const startM = roseJoin.racer.meters;
  let maxY = 0;
  for (let tick = 0; tick < 39; tick++) {
    crowd.update(1 / 60, tick / 60, track, 5.0, 450, particles, 1.0);
    if (roseJoin.racer.y > maxY) maxY = roseJoin.racer.y;
  }
  const gainedM = roseJoin.racer.meters - startM;
  assert.ok(gainedM >= 4.8, `1 Rose must launch sender >= +4.8m in 0.65s (got ${gainedM.toFixed(2)}m)`);
  assert.ok(maxY >= 3.0, `1 Rose ballistic arc must reach height >= 3.0 (got ${maxY.toFixed(2)})`);

  // blastRivals knocks nearby unshielded rivals -7m while leaving attacker untouched
  crowd.resetCourse(60, 450);
  for (let i = 0; i < crowd.activeCount; i++) {
    crowd.racers[i].invulnTimer = 0;
    crowd.racers[i].shieldTimer = 0;
  }
  const attacker = crowd.racers[0];
  attacker.userId = 'attacker_u';
  attacker.meters = 64;
  attacker.launchTimer = 0.5;
  const victim = crowd.racers[1];
  victim.meters = 65;
  const beforeAttackerM = attacker.meters;
  const blast = crowd.blastRivals(attacker.userId, 64, 10.0, 7.0, 12);
  assert.ok(blast.hitCount >= 5, `blastRivals should hit nearby pack (got ${blast.hitCount})`);
  assert.equal(attacker.meters, beforeAttackerM, 'attacker must remain untouched');
  assert.equal(victim.meters, 58, 'victim must be knocked back by exact -7m');

  // V8 Hero scaling & gifter shield: high-coin leader scales >= 1.24x and keeps giftShieldTimer > 0
  crowd.resetCourse(100, 450);
  const whale = crowd.joinOrBoostViewer(
    { type: 'gift', user_id: 'whale_vip', username: 'whale', nickname: 'WhaleVIP', gift_name: 'Doughnut', coins: 60, count: 1 },
    60,
    { maxM: 450 }
  );
  assert.equal(whale.accepted, true);
  assert.ok(whale.racer.giftShieldTimer > 0, 'coin supporter must receive giftShieldTimer');
  for (let t = 0; t < 45; t++) {
    crowd.update(1 / 60, 1 + t / 60, track, 5.0, 450, particles, 1.0);
  }
  crowd.syncInstances(2.0, 1.0, whale.racer.meters);
  assert.ok(whale.racer.visualScale >= 1.24, `coin VIP visualScale must be >= 1.24 (got ${whale.racer.visualScale})`);
  const isolatedCrowdScene = new THREE.Scene();
  new CrowdRacerSystem(isolatedCrowdScene, pfpCache, 100);
  assert.ok(
    isolatedCrowdScene.children.length <= 10,
    `CrowdRacerSystem must keep <= 10 own scene children (got ${isolatedCrowdScene.children.length})`
  );
});
