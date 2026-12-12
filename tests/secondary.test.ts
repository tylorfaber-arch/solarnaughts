import test from 'node:test';
import assert from 'node:assert/strict';
import { ArenaSimulation } from '../src/game/sim';
import { computeHeroStats, HERO_LIST } from '../src/game/heroes';
import { secondary, secondaryStats } from '../src/game/secondary';
import { buildAbilityTooltip, buildUpgradeTooltip } from '../src/game/tooltips';
import type { HeroId } from '../src/game/types';

function lane(id: HeroId) {
  const sim = new ArenaSimulation(id);
  const [hero, ally, far, foe, second] = sim.heroes;
  for (const [i, h] of sim.heroes.entries()) {
    Object.assign(h, {
      x: 1300 + [0, 58, -320, 108, 196, 500][i],
      y: 405,
      vx: 0,
      vy: 0,
      aimAngle: 0,
      invulnTimer: 0,
      hp: 100,
      shield: 0,
      inDropPod: false,
      alive: true,
      grounded: false,
    });
  }
  sim.droids = [];
  sim.summons = [];
  sim.creeps = [];
  const fire = () => sim['castPrimary'](hero, computeHeroStats(id, hero.upgrades));
  const advance = () => {
    for (let i = 0; i < 40; i++) sim['updateProjectiles'](1 / 60);
  };
  return { sim, hero, ally, far, foe, second, fire, advance };
}

test('each secondary has its own cooldown, input and HUD data across all 19 heroes', () => {
  assert.equal(new Set(Object.values(secondary).map((a) => a.name)).size, 19);
  for (const { id } of HERO_LIST) {
    const { sim, hero } = lane(id);
    sim.heroes = [hero];
    const input = {
      seq: 1,
      moveDir: 0 as const,
      wantSecondary: true,
      wantPrimary: false,
      wantJump: false,
      holdingJump: false,
      wantDrop: false,
      wantSkill1: false,
      wantSkill2: false,
      wantRecall: false,
      aimAngle: 0,
      aimWorldX: 1500,
      aimWorldY: 405,
    };
    sim.setHumanInput(hero.id, input);
    sim.setHumanInput(hero.id, { ...input, seq: 2, wantSecondary: false });
    sim.step(1 / 60);
    const snap = sim.buildSnapshot();
    assert.equal(snap.heroes[0].secondaryCd, secondary[id].cooldown, id);
    assert.equal(hero.skill1Cd + hero.skill2Cd + hero.primaryShotCounter, 0, id);
    assert.equal(snap.projectiles.filter((p) => p.kind === 'secondary').length, secondary[id].count, id);
    sim.setHumanInput(hero.id, { ...input, seq: 3 });
    sim.step(1 / 60);
    assert.ok(hero.secondaryCd < secondary[id].cooldown, id);
    const data = buildAbilityTooltip(id, 'secondary', computeHeroStats(id, {}), {});
    assert.equal(data.keyLabel, 'RMB');
    assert.equal(data.availableUpgrades.length, 3);
  }
});
test('each primary path modifies the secondary shown in its forge preview', () => {
  for (const def of HERO_LIST) {
    const nodes = def.upgrades.filter((n) => n.row === 'primary');
    nodes.forEach((node, i) => {
      const spec = secondaryStats(def.id, def.upgrades, { [node.id]: 1 });
      const field = (['damage', 'cooldown', 'range'] as const)[i];
      assert.notEqual(spec[field], secondary[def.id][field]);
      assert.ok(
        buildUpgradeTooltip(def.id, node, {}, 999).deltas.some((d) => d.label === 'Secondary ' + field)
      );
    });
  }
});
test('Neris heals nearby teammates once per damaged champion per pearl, with a stronger Blood Pearl', () => {
  const { hero, ally, far, foe, second, fire, advance } = lane('neris');
  fire();
  advance();
  assert.ok(foe.hp < 100 && second.hp < 100);
  assert.equal(ally.hp, 128);
  assert.equal(far.hp, 100);
  assert.ok(hero.hp > 100 && hero.hp < 104);
  hero.upgrades.neris_2 = 1;
  fire();
  advance();
  assert.equal(ally.hp, 168);
});
test('passing through teammates, invulnerable targets or intact shields produces no pearl healing', () => {
  const { ally, foe, second, fire, advance } = lane('neris');
  foe.invulnTimer = 1;
  second.shield = 200;
  fire();
  advance();
  assert.equal(ally.hp, 100);
});
test('Neris can activate a healing Undertow and stronger Drowned Choir', () => {
  const { hero, ally, sim } = lane('neris');
  hero.upgrades.neris_3 = 1;
  const stats = computeHeroStats('neris', hero.upgrades);
  sim['castSkill1'](hero, stats, ally.x, ally.y);
  sim['updateHazards'](0.61);
  assert.equal(ally.hp, 130);
  sim['castSkill2'](hero, stats);
  assert.equal(ally.hp, Math.min(ally.maxHp, 214));
});
test('healer bolts and group healing use the actual values shown at the forge', () => {
  for (const id of ['korak', 'seraph'] as const) {
    const { hero, ally, sim, fire, advance } = lane(id);
    if (id === 'seraph') hero.upgrades.sr_p2 = 1;
    fire();
    advance();
    assert.equal(ally.hp, id === 'korak' ? 121 : 128);
    const stats = computeHeroStats(id, hero.upgrades);
    if (id === 'korak') {
      sim['castSkill1'](hero, stats, ally.x, ally.y);
      sim['updateSummons'](0.7);
      assert.equal(ally.hp, 143);
    } else {
      sim['castSkill2'](hero, stats);
      assert.equal(ally.hp, 194);
    }
  }
});
test('overclock reopens rows after four distinct choices and grants stackable infusions', () => {
  const { sim, hero } = lane('neris');
  hero.solar = 5000;
  const buy = (id: string) => sim.buyUpgradeForHero(hero.id, id);
  assert.ok(buy('neris_2'));
  assert.equal(hero.solar, 4780);
  assert.equal(buy('neris_1'), false);
  assert.equal(buy('asc_wrath'), false);
  for (const id of ['neris_3', 'neris_7', 'neris_9', 'neris_1', 'asc_wrath', 'asc_wrath'])
    assert.ok(buy(id), id);
  assert.equal(hero.upgrades.asc_wrath, 2);
  assert.equal(hero.solar, 1370);
});

test('Keth and Mote forge a fourth strike, with all warnings inside cast range', () => {
  for (const id of ['keth', 'mote'] as const) {
    const { sim, hero } = lane(id);
    hero.upgrades[id + '_3'] = 1;
    const stats = computeHeroStats(id, hero.upgrades);
    sim['castSkill1'](hero, stats, hero.x + 1200, hero.y);
    assert.equal(sim.hazards.length, 4);
    assert.ok(sim.hazards.every((hz) => hz.x <= hero.x + stats.skill1Range));
  }
});

test('Secondary attacks receive the damage infusion and remain separate from Q and E', () => {
  const { sim, hero } = lane('seraph');
  hero.upgrades.asc_wrath = 2;
  sim['castSecondary'](hero);
  assert.equal(sim.projectiles[0].damage, Math.round(secondary.seraph.damage * 1.24));
  assert.equal(hero.skill1Cd + hero.skill2Cd, 0);
});
