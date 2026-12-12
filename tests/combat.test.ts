import test from 'node:test';
import assert from 'node:assert/strict';
import { ArenaSimulation } from '../src/game/sim';
import { HERO_LIST } from '../src/game/heroes';
import type { PlayerInputPacket } from '../src/game/netTypes';

const idle: PlayerInputPacket = {
  seq: 1, moveDir: 0, wantDrop: false, wantJump: false, holdingJump: false,
  wantPrimary: false, wantSkill1: false, wantSkill2: false, wantRecall: false,
  aimAngle: 0, aimWorldX: 700, aimWorldY: 400,
};

function setup() {
  const sim = new ArenaSimulation();
  const hero = sim.heroes[0];
  Object.assign(hero, { inDropPod: false, grounded: false, x: 420, y: 400, vy: 0 });
  return { sim, hero };
}

for (const slot of [1, 2] as const) {
  for (const early of [0.1, 0.25]) {
    test(`skill ${slot} pressed ${early}s early`, () => {
      const { sim, hero } = setup();
      const cd = `skill${slot}Cd` as const;
      hero[cd] = early;
      sim.setHumanInput(hero.id, { ...idle, [`wantSkill${slot}`]: true });
      for (let i = 0; i < 20; i++) {
        sim.step(1 / 60);
        sim.setHumanInput(hero.id, idle);
      }
      assert.equal(hero[cd] > 0, early === 0.1);
      assert.equal(sim.humanInputs.get(hero.id)?.[`queuedSkill${slot}`], false);
    });
  }
}

test('fast fall reverses ascent without dropping through the landing platform', () => {
  const { sim, hero } = setup();
  hero.vy = -200;
  sim.setHumanInput(hero.id, { ...idle, wantDrop: true });
  sim.step(1 / 60);
  assert.ok(hero.vy >= 660);
  assert.equal(hero.dropThroughTimer, 0);
});

test('damage snapshot separates absorbed damage and caps overkill', () => {
  const { sim, hero } = setup();
  const victim = sim.heroes.find(h => h.team !== hero.team)!;
  Object.assign(victim, { invulnTimer: 0, shield: 10, hp: 20 });
  sim['applyDamageToHero'](victim, 500, hero);
  const damage = sim.buildSnapshot().fx.find(ev => ev.kind === 'damage');
  assert.equal(damage?.amount, 20);
  assert.equal(damage?.absorbed, 10);
  assert.equal(damage?.broken, true);
  assert.equal(damage?.ownerId, hero.id);
});

test('all champions can deploy and use both inputs in a six-player simulation', () => {
  for (const def of HERO_LIST) {
    const sim = new ArenaSimulation(def.id);
    const hero = sim.heroes[0];
    for (let i = 0; i < 600; i++) {
      sim.setHumanInput(hero.id, { ...idle, seq: i, moveDir: 1, wantPrimary: true,
        wantSkill1: i === 360, wantSkill2: i === 420 });
      sim.step(1 / 60);
    }
    assert.equal(hero.inDropPod, false);
    assert.ok(sim.heroes.every(h => Number.isFinite(h.x + h.y + h.hp)));
    assert.ok(sim.drainFx().some(ev => ev.kind === 'ability' && ev.ownerId === hero.id), def.id);
  }
});
