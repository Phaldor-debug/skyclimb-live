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
    arc: noop,
    clip: noop,
    drawImage: noop,
    fill: noop,
    stroke: noop,
    save: noop,
    restore: noop,
    fillText: noop,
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

const { ImpactDirector } = await import('../frontend/overlay/src3d/impactDirector.js');
const { PfpTextureCache } = await import('../frontend/overlay/src3d/textures.js');

function makeEngineStub(startMeters = 40, state = 'RUN') {
  const scene = new THREE.Scene();
  const pfpCache = new PfpTextureCache();
  const particles = { burst: () => {} };
  const director = new ImpactDirector(scene, pfpCache, particles);
  const runner = {
    meters: startMeters,
    state,
    root: new THREE.Group(),
    freezeTimer: 0,
    triggerTumble(drop) {
      this.lastTumble = drop;
      this.state = 'TUMBLE';
    },
    triggerKnockback(dur) {
      this.lastKnockback = dur;
      this.state = 'STUNNED';
    },
    triggerStun() {},
  };
  const engine = {
    scene,
    pfpCache,
    particles,
    director,
    runner,
    checkpointMeters: 25,
    hitStopTimer: 0,
    trauma: 0,
    addTrauma(v) {
      this.trauma = Math.min(1, this.trauma + v);
    },
    fovImpulse: 0,
    trackRollTarget: 0,
    lastFall: null,
    audio: null,
    hud: { pushBanner: () => {} },
    ego: { reactToEvent: () => {} },
    recordHighlight: () => {},
    recordScar: () => {},
    config: {
      tower_height_meters: 100,
      base_rose_drop_min: 2.0,
      base_rose_drop_max: 15.0,
      checkpoint_interval: 25,
      boss_pierces_shield: true,
    },
  };
  return { engine, director, runner, pfpCache };
}

test('1 Rose triggers deterministic windup and guaranteed knockback on contact', () => {
  const { engine, director, runner } = makeEngineStub(40);
  const ev = {
    event_id: 'ev_rose_1',
    user_id: 'u1',
    nickname: 'Ahmet',
    effect: 'sabotage_small',
    power: 1.0,
    count: 1,
  };
  director.scheduleSabotage(ev, engine);
  assert.ok(director.activeStrike, 'activeStrike should be scheduled');
  assert.equal(director.activeStrike.contacted, false);

  director.update(0.45, engine);
  assert.ok(director.activeStrike.contacted, 'strike must make guaranteed contact after windup');
  for (let i = 0; i < 12; i++) director.update(0.05, engine);
  assert.ok(runner.meters < 40, `runner meters (${runner.meters}) must drop strictly below 40`);
  assert.equal(Number.isNaN(runner.meters), false);
});

test('Shield HP absorbs small sabotage and stops on exact 0 overflow shatter', () => {
  const { engine, director, runner } = makeEngineStub(40);
  director.grantShield(18.0, 24.0);
  assert.equal(director.shieldHp, 18.0);

  director.scheduleSabotage(
    {
      event_id: 'ev_shield_chip',
      user_id: 'u2',
      nickname: 'Mehmet',
      effect: 'sabotage_small',
      power: 1.0,
      count: 1,
    },
    engine
  );
  director.update(0.45, engine);
  assert.equal(runner.meters, 40, 'runner meters stay intact while shield absorbs hit');
  assert.ok(director.shieldHp > 0 && director.shieldHp < 18, 'shield HP chips cleanly');

  // Exact shield depletion with zero overflow must not drop meters
  director.pendingPushMeters = 0;
  director.shieldHp = 5.0;
  const before = runner.meters;
  director._executeGuaranteedContact(
    {
      tier: 1,
      nickname: 'TamKiran',
      userId: 'u_exact',
      isBoss: false,
      totalCount: 1,
      totalDrop: 5.0,
    },
    engine
  );
  assert.equal(director.shieldHp, 0);
  assert.equal(runner.meters, before, 'exact shatter with 0 overflow must return early without meter drop');
});

test('CELEBRATE state makes runner immune to sabotage strikes', () => {
  const { engine, director, runner } = makeEngineStub(100, 'CELEBRATE');
  director.scheduleSabotage(
    {
      event_id: 'ev_celeb',
      user_id: 'u3',
      nickname: 'Ali',
      effect: 'earthquake_boss',
      power: 2.0,
      count: 100,
    },
    engine
  );
  assert.equal(director.activeStrike, null, 'CELEBRATE must block new strikes');
  assert.equal(runner.meters, 100);
});

test('Real viewer gift overrides idle parkour hazard during coalescing', () => {
  const { engine, director } = makeEngineStub(40);
  director.scheduleSabotage(
    {
      event_id: 'haz_1',
      user_id: 'parkur_engel',
      nickname: 'PARKUR ENGELİ',
      isHazard: true,
      effect: 'sabotage_small',
      power: 0.4,
      count: 1,
    },
    engine
  );
  assert.equal(director.activeStrike.isHazard, true);

  director.scheduleSabotage(
    {
      event_id: 'real_gift_1',
      user_id: 'viewer_99',
      nickname: 'GercekIzleyici',
      isHazard: false,
      effect: 'sabotage_big',
      power: 1.5,
      count: 5,
    },
    engine
  );
  assert.equal(director.activeStrike.isHazard, false);
  assert.equal(director.activeStrike.userId, 'viewer_99');
  assert.equal(director.activeStrike.nickname, 'GercekIzleyici');
  assert.ok(director.activeStrike.tier >= 2);
});

test('PfpTextureCache redactKeys cleans cache and matches encoded/raw keys', () => {
  const cache = new PfpTextureCache();
  const fakeTex = { disposed: false, dispose() { this.disposed = true; } };
  cache.textures.set('/api/avatar/fallback/troll%20user.svg', fakeTex);
  cache.uploadQueue.push({ targetUrl: '/api/avatar/fallback/troll%20user.svg', reqEpoch: cache.epoch });

  cache.redactKeys(['troll user']);
  assert.equal(fakeTex.disposed, true);
  assert.equal(cache.textures.size, 0);
  assert.equal(cache.uploadQueue.length, 0);
  assert.equal(cache.redactedKeys.has('troll user'), true);
});

test('clearActiveStrikes cancels pending storm without dropping meters or wiping shield', () => {
  const { engine, director, runner } = makeEngineStub(45);
  director.grantShield(18.0, 24.0);
  director.scheduleSabotage(
    {
      event_id: 'ev_panic',
      user_id: 'u_panic',
      nickname: 'PanicUser',
      effect: 'earthquake_boss',
      power: 2.0,
      count: 100,
    },
    engine
  );
  assert.ok(director.activeStrike);
  director.clearActiveStrikes();
  assert.equal(director.activeStrike, null);
  assert.equal(director.pendingPushMeters, 0);
  assert.equal(runner.meters, 45);
  assert.equal(director.shieldHp, 18.0);
});

test('PfpTextureCache returns per-initial texture synchronously for unseen users (not ?)', () => {
  const cache = new PfpTextureCache();
  cache._fetchAndQueue = async () => {};
  const texB = cache.getTexture('', 'BerkeTroll');
  const texA = cache.getTexture('', 'AyseGS');
  assert.notEqual(texB, cache.defaultTexture);
  assert.notEqual(texB, texA);
});
