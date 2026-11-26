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
