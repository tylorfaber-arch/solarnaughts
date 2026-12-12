import test from 'node:test';
import assert from 'node:assert/strict';
import { HERO_LIST } from '../src/game/heroes';
import { heroTheme } from '../src/components/Heraldry';
import { emblems } from '../src/game/castArt';

test('every starting champion has a distinct UI colour and spell emblem', () => {
  const colors = HERO_LIST.map(hero => Object.values(heroTheme(hero.id))[0]);
  const symbols = HERO_LIST.map(hero => emblems[hero.id]);
  assert.ok(colors.every(color => /^#[0-9a-f]{6}$/i.test(color)));
  assert.ok(symbols.every(path => path.startsWith('M')));
  assert.equal(new Set(colors).size, HERO_LIST.length);
  assert.equal(new Set(symbols).size, HERO_LIST.length);
});
