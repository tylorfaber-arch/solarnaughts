import test from 'node:test';
import assert from 'node:assert/strict';
import { ArenaSimulation } from '../src/game/sim';
import { computeHeroStats, HERO_LIST, infusionsFor, origin } from '../src/game/heroes';
import { frontierIds, type FrontierId } from '../src/game/frontier';
import { pickVoiceLine } from '../src/game/voiceLines';
import { buildAbilityTooltip } from '../src/game/tooltips';
import { armPose } from '../src/game/motion';

function duel(id: FrontierId) {
  const sim = new ArenaSimulation(id);
  const [me, ally, , foe] = sim.heroes;
  sim.heroes = [me, ally, foe];
  for (const [index, h] of sim.heroes.entries()) {
    Object.assign(h, {
      x: 1300 + index * 40,
      y: 400,
      vx: 0,
      vy: 0,
      invulnTimer: 0,
      alive: true,
      inDropPod: false,
      hp: 200,
      shield: 0,
      aimAngle: 0,
      grounded: false,
    });
  }
  const stats = computeHeroStats(id, {});
  const q = () => sim['castSkill1'](me, stats, foe.x, foe.y);
  const e = () => sim['castSkill2'](me, stats);
  const advance = (dt: number) => sim['updateHazards'](dt);
  return { sim, me, ally, foe, q, e, advance, stats };
}

test('19 champions have complete talent, animation, tooltip and voice coverage', () => {
  assert.equal(new Set(HERO_LIST.map((h) => h.id)).size, 19);
  for (const hero of HERO_LIST) {
    const id = hero.id;
    assert.ok(pickVoiceLine(id, 'select'));
    for (const slot of ['primary', 'skill1', 'skill2'] as const) {
      const tooltip = buildAbilityTooltip(id, slot, computeHeroStats(id, {}), {});
      assert.ok(tooltip.stats.length > 0, id + ' ' + slot);
      assert.equal(tooltip.availableUpgrades.length, 3);
    }
    assert.equal(new Set(hero.upgrades.map((n) => n.id)).size, 12);
    const aspects = [...hero.upgrades, ...infusionsFor(id)].map((t) => t.aspect);
    if (origin(id) === 'human') assert.ok(!aspects.includes('cyber'), id);
    if (origin(id) === 'invader')
      assert.ok(
        aspects.every((a) => a === 'cyber'),
        id
      );
    for (const direction of [-1, 1]) {
      for (let i = 0; i <= 24; i++) {
        const pose = armPose(id, i / 24, (Math.PI * i) / 12, 0.5, i / 24, i / 24, 1, direction);
        assert.ok(Object.values(pose).every(Number.isFinite), id);
      }
    }
  }
});

for (const id of frontierIds) {
  test(id + ' publishes a primary and telegraph, with damage only on impact', () => {
    const { sim, me, foe, stats, q, advance } = duel(id);
    sim['castPrimary'](me, stats);
    q();
    const snap = sim.buildSnapshot();
    assert.equal(snap.projectiles[0].kind, id);
    assert.equal(snap.hazards[0].kind, id);
    assert.equal(snap.heroes[0].primaryShotCounter, 1);
    advance(0.1);
    assert.equal(foe.hp, 200);
    advance(1);
    assert.ok(foe.hp < 200);
    const hp = foe.hp;
    advance(0.4);
    assert.equal(foe.hp, hp);
    assert.equal(sim.hazards.length, 0);
  });
}

test('Ysra freezes only previously chilled enemies and protects allies', () => {
  const cold = duel('ysra'),
    warm = duel('ysra');
  warm.q();
  warm.advance(0.6);
  assert.equal(warm.foe.stunTimer, 0);
  cold.q();
  cold.e();
  cold.advance(0.6);
  assert.equal(cold.ally.shield, 52);
  assert.equal(cold.foe.stunTimer, 1.1);
});
test('Ferren gets a missing-health shield and bonus against burning champions', () => {
  const { me, foe, q, e, advance } = duel('ferren');
  e();
  assert.equal(me.shield, 30 + (me.maxHp - 200) * 0.3);
  assert.ok(foe.burnTimer > 0);
  q();
  advance(0.7);
  assert.equal(foe.hp, 57);
});
test('Neris pulls before healing her choir', () => {
  const { sim, foe, ally, q, e, advance } = duel('neris');
  foe.x += 80;
  q();
  foe.x += 90;
  advance(0.61);
  assert.ok(foe.x < 1490);
  ally.hp = 50;
  foe.x = 1400;
  e();
  assert.equal(ally.hp, 100);
  assert.equal(sim.heroes.length, 3);
});
test('Oren knocks enemies out and shields allies', () => {
  const { foe, ally, e } = duel('oren');
  e();
  assert.ok(foe.vx > 0 && foe.vy < 0);
  assert.equal(ally.shield, 70);
  assert.equal(foe.shield, 0);
});
test('Keth staggers three locks and retreats opposite its aim', () => {
  const { sim, me, q, e, advance } = duel('keth');
  q();
  advance(0.41);
  assert.deepEqual(
    sim.hazards.map((h) => h.triggered),
    [true, false, false]
  );
  e();
  assert.ok(me.vx < 0 && me.vy < 0);
});
test('the invasion has exactly six native machines', () => {
  assert.deepEqual(
    HERO_LIST.filter((h) => origin(h.id) === 'invader')
      .map((h) => h.id)
      .sort(),
    ['keth', 'mote', 'rasp', 'silex', 'vhor', 'xylar']
  );
});
test('Vhor only consumes hostile shots inside the horizon and launches enemies', () => {
  const { sim, foe, me, stats, q, e, advance } = duel('vhor');
  sim['castPrimary'](me, stats);
  const p = sim.projectiles[0];
  sim.projectiles.push({ ...p, team: foe.team, x: foe.x }, { ...p, team: foe.team, x: foe.x + 400 });
  e();
  assert.equal(sim.projectiles.length, 2);
  assert.equal(me.shield, 46);
  q();
  advance(0.51);
  assert.ok(foe.vy < 0);
  assert.equal(foe.stunTimer, 0.55);
});
test('Silex splits the third shot, converts hostile payloads and can be interrupted', () => {
  const { sim, foe, me, stats, q, e, advance } = duel('silex');
  for (let i = 0; i < 3; i++) sim['castPrimary'](me, stats);
  assert.equal(sim.projectiles.length, 5);
  const p = sim.projectiles[0];
  Object.assign(p, { team: foe.team, ownerId: foe.id, dotKind: 'burn', damage: 99, vx: -110 });
  e();
  const r = sim.projectiles[0];
  assert.equal(r.team, me.team);
  assert.equal(r.ownerId, me.id);
  assert.equal(r.dotKind, undefined);
  assert.equal(r.damage, 22);
  assert.ok(r.vx > 0);
  q();
  advance(0.3);
  assert.equal(me.x, foe.x);
  const stopped = duel('silex');
  stopped.q();
  stopped.me.stunTimer = 0.5;
  stopped.advance(0.3);
  assert.equal(stopped.me.x, 1300);
  assert.equal(stopped.foe.hp, 200);
});
test('Mote repairs allies, clamps cooldowns and repeats three drone strikes', () => {
  const { me, ally, foe, q, e, advance } = duel('mote');
  ally.hp = 50;
  ally.skill1Cd = 1;
  foe.skill1Cd = 4;
  q();
  e();
  assert.equal(ally.hp, 86);
  assert.ok(Math.abs(me.skill1Cd - 6.7) < 1e-9);
  assert.equal(ally.skill1Cd, 0);
  assert.equal(foe.skill1Cd, 4);
  advance(0.43);
  assert.equal(foe.hp, 150);
  advance(0.32);
  advance(0.32);
  assert.equal(foe.hp, 100);
});
test('Rasp only resets Cull after a kill', () => {
  const { me, foe, q, advance } = duel('rasp');
  q();
  advance(0.39);
  assert.ok(me.skill1Cd > 0);
  foe.hp = 80;
  foe.maxHp = 300;
  q();
  advance(0.4);
  assert.equal(foe.alive, false);
  assert.equal(me.skill1Cd, 0);
});
test('signature talents change how each new invader uses its second skill', () => {
  for (const id of ['vhor', 'silex', 'mote', 'rasp'] as const) {
    const { sim, me, ally, foe, stats } = duel(id);
    sim['castPrimary'](me, stats);
    sim.projectiles[0].team = foe.team;
    me.skill1Cd = 6;
    const upgraded = computeHeroStats(id, { [id + '_7']: 1 });
    sim['castSkill2'](me, upgraded);
    assert.equal(me.skill2Cd, stats.skill2Cooldown - 1.5);
    if (id === 'vhor') assert.equal(ally.shield, 12);
    if (id === 'silex') assert.equal(sim.projectiles[0].pierce, true);
    if (id === 'mote' || id === 'rasp') assert.equal(me.skill1Cd, 3);
  }
});
