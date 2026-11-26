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

const { PfpTextureCache } = await import('../frontend/overlay/src3d/textures.js');
const { TrackSystem } = await import('../frontend/overlay/src3d/track.js');
const { CrowdRacerSystem } = await import('../frontend/overlay/src3d/crowdRacers.js');
const { AICommentator } = await import('../frontend/overlay/src3d/commentator.js');
const { getZoneState } = await import('../frontend/overlay/src3d/theme.js');

test('V6 150-racer 0m->450m physics soak test proves zero death loops, fast performance & real obstacles', () => {
  const scene = new THREE.Scene();
  const pfpCache = new PfpTextureCache();
  pfpCache._fetchAndQueue = async () => {};
  const particles = { burst: () => {}, confetti: () => {} };
  const track = new TrackSystem(scene, pfpCache, particles);
  const crowd = new CrowdRacerSystem(scene, pfpCache, 150);

  for (const seed of [20261126, 98765432]) {
    track.buildCourse(seed, 450, 90);
    crowd.resetCourse(0);

    const dt = 1 / 60;
    let elapsed = 0;
    let winnerSeen = false;
    const baseSpeed = 450 / 90; // 5.0 m/s

    const t0 = performance.now();
    // Simulate 115s of live parkour across 450m
    for (let tick = 0; tick < 6900; tick++) {
      elapsed += dt;
      const leader = crowd.getLeader();
      const zoneState = getZoneState(leader ? leader.meters : 0, 'auto', 450);
      track.update(leader ? leader.meters : 0, 0, 450, 90, zoneState, null, [], elapsed, dt);
      const res = crowd.update(dt, elapsed, track, baseSpeed, 450, particles, 1.0);
      if (res.winner) winnerSeen = true;

      // Coin boost test mid-race at t = 25s
      if (tick === 1500) {
        crowd.joinOrBoostViewer(
          { type: 'gift', user_id: 'vip_coin', username: 'vip_coin', nickname: 'VIP_Jeton', coins: 30, count: 1 },
          30
        );
      }
    }
    const elapsedMs = performance.now() - t0;
    const msPerTick = elapsedMs / 6900;

    let maxStuck = 0;
    let finishers = 0;
    let totalHits = 0;
    for (let i = 0; i < crowd.activeCount; i++) {
      const r = crowd.racers[i];
      if (r.maxStuckObserved > maxStuck) maxStuck = r.maxStuckObserved;
      if (r.meters >= 450 - 0.1) finishers += 1;
      totalHits += r.obstacleHits;
    }

    assert.equal(winnerSeen, true, `seed ${seed}: winner must finish 450m course`);
    assert.ok(maxStuck < 4.5, `seed ${seed}: zero death loops allowed (maxStuck=${maxStuck.toFixed(2)}s)`);
    assert.ok(finishers >= 100, `seed ${seed}: >= 100 of 150 racers must finish 450m (got ${finishers})`);
    assert.ok(totalHits > 50, `seed ${seed}: obstacles must actively collide with racers (hits=${totalHits})`);
    assert.ok(msPerTick < 4.0, `seed ${seed}: 150 racers must update fast (< 4ms/tick, got ${msPerTick.toFixed(2)}ms)`);

    const vip = crowd.racers.find((r) => r.userId === 'vip_coin');
    assert.ok(vip && vip.coinsSpent >= 30 && vip.meters >= 440, 'VIP coin booster must surge toward finish');
  }
});

test('V6 AICommentator generates Turkish race announcements with priority & cooldowns', () => {
  const comm = new AICommentator();
  comm.onRaceStart(2, 100, 1.0);
  assert.ok(comm.getDisplayState().activeText.length > 10);

  comm.onMassWipeout(5, 'sweeper', 2.0);
  comm.update(0.1, 2.1);

  comm.onLeadChange('Mert 🔥', 180, 6.0);
  assert.ok(comm.getDisplayState().activeText.includes('Mert'));

  comm.update(4.2, 10.2);
  comm.onCoinSurge('Zeynep ✨', 30, 1, 3, 10.2);
  assert.ok(comm.getDisplayState().activeText.includes('Zeynep'));

  comm.onFinalSprint('Zeynep ✨', 55, 25.0);
  assert.equal(comm.getDisplayState().tag, 'FİNAL SPRİNTİ');

  comm.onWinner('Zeynep ✨', 3, 30.0);
  assert.equal(comm.getDisplayState().tag, '🏆 ŞAMPİYON');
  assert.ok(comm.getDisplayState().activeText.includes('Zeynep'));
});
