import type { AbilityMeta, HeroId, UpgradeNode } from './types.ts';

interface Shot extends AbilityMeta {
  damage: number;
  range: number;
  speed: number;
  count: number;
  spread: number;
  radius: number;
  pierce?: boolean;
  slow?: number;
  heal?: number;
  drain?: number;
  burn?: number;
  venom?: number;
  stun?: number;
  splash?: number;
  push?: number;
  recoil?: number;
}
function attack(
  name: string,
  icon: AbilityMeta['icon'],
  description: string,
  cooldown: number,
  damage: number,
  range: number,
  speed: number,
  extra: Partial<Shot> = {}
): Shot {
  return {
    name,
    icon,
    description,
    cooldown,
    damage,
    range,
    speed,
    keyLabel: 'RMB',
    count: 1,
    spread: 0,
    radius: 8,
    ...extra,
  };
}

export const secondary: Record<HeroId, Shot> = {
  marrow: attack(
    'Grave Rake',
    'alt_marrow',
    'Sweep a short arc that pulls champions toward you.',
    2.8,
    31,
    174,
    585,
    { radius: 17, pierce: true, push: -310 }
  ),
  seraph: attack(
    'Mercy Ray',
    'alt_seraph',
    'Pass light through the line, healing teammates and striking foes.',
    2.9,
    21,
    525,
    970,
    { pierce: true, heal: 48 }
  ),
  korak: attack(
    'Spirit Flock',
    'alt_korak',
    'Three spirits fan out. Each mends allies it crosses.',
    3.2,
    11,
    380,
    585,
    { count: 3, spread: 0.29, heal: 21 }
  ),
  vorg: attack(
    'Night Split',
    'alt_vorg',
    'Two draining shadows spread apart. Aim close to hit twice.',
    2.45,
    21,
    290,
    795,
    { count: 2, spread: 0.2, drain: 0.45 }
  ),
  bastion: attack(
    'Chapel Bell',
    'alt_bastion',
    'A heavy peal pushes back the first champion struck.',
    2.9,
    35,
    256,
    535,
    { radius: 14, push: 490 }
  ),
  vexia: attack(
    'Deadeye',
    'alt_vexia',
    'A narrow, high-speed shot reaches beyond normal attack range.',
    2.8,
    42,
    685,
    1260,
    { radius: 5 }
  ),
  xylar: attack(
    'Scissor Cut',
    'alt_xylar',
    'Cross a target with twin blades that slow it and break your cloak.',
    2.25,
    18,
    224,
    800,
    { count: 2, spread: 0.17, slow: 0.8 }
  ),
  caldris: attack(
    'Bone Tithe',
    'alt_caldris',
    'A slow, piercing shard drains half its damage as health.',
    3.3,
    28,
    420,
    490,
    { pierce: true, drain: 0.5, radius: 11 }
  ),
  vespra: attack(
    'Adder Spit',
    'alt_vespra',
    'Spray venom in a short fan. Each hit adds a stack.',
    3,
    9,
    261,
    620,
    { count: 3, spread: 0.26, venom: 4 }
  ),
  vale: attack(
    'Sunspot',
    'alt_vale',
    'A delayed solar charge bursts at contact or maximum range.',
    2.7,
    31,
    380,
    480,
    { splash: 78 }
  ),
  ysra: attack(
    'Sleet Fan',
    'alt_ysra',
    'Spread five ice shards to chill a crowd for Stillwater.',
    3,
    9,
    314,
    655,
    { count: 5, spread: 0.19, slow: 1.4 }
  ),
  ferren: attack(
    'Forge Breath',
    'alt_ferren',
    'Three hot sparks ignite a close target before Kiln Bell.',
    2.6,
    12,
    209,
    540,
    { count: 3, spread: 0.24, burn: 2 }
  ),
  neris: attack(
    'Undercurrent',
    'alt_neris',
    'A piercing tide slows enemies and heals allies it crosses.',
    3.1,
    24,
    418,
    550,
    { pierce: true, slow: 0.85, heal: 36, radius: 13 }
  ),
  oren: attack(
    'Rivet Lock',
    'alt_oren',
    'A short piston strike briefly stuns the first target.',
    3.5,
    29,
    190,
    735,
    { stun: 0.36, radius: 12 }
  ),
  keth: attack(
    'Bore Line',
    'alt_keth',
    'A narrow lance drills through the whole formation.',
    3.15,
    32,
    610,
    1160,
    { pierce: true, radius: 5 }
  ),
  vhor: attack(
    'Mass Sink',
    'alt_vhor',
    'Compress a pocket of space, slowing the group inside.',
    3.4,
    29,
    338,
    495,
    { slow: 1.25, splash: 92 }
  ),
  silex: attack(
    'Prism Dash',
    'alt_silex',
    'Lunge forward behind two piercing mirror shards.',
    2.9,
    14,
    260,
    856,
    { recoil: -395, count: 2, spread: 0.15, pierce: true }
  ),
  mote: attack(
    'Patch Cable',
    'alt_mote',
    'Thread a repair pulse through allies and slow the first enemy.',
    2.6,
    17,
    470,
    740,
    { slow: 1.2, heal: 39 }
  ),
  rasp: attack(
    'Wing Shear',
    'alt_rasp',
    'Fire three quills and recoil away from a pursuer.',
    2.7,
    13,
    340,
    930,
    {
      recoil: 345,
      count: 3,
      spread: 0.21,
    }
  ),
};

export const secondaryBonus = [
  '+20% secondary damage',
  '20% shorter secondary cooldown',
  '+25% secondary range',
];

export function secondaryStats(id: HeroId, nodes: UpgradeNode[], ranks: Record<string, number>): Shot {
  const base = secondary[id];
  const [power, tempo, reach] = nodes
    .filter((node) => node.row === 'primary')
    .map((node) => ranks[node.id] > 0);
  return {
    ...base,
    damage: Math.round(base.damage * (power ? 1.2 : 1) * (1 + (ranks.asc_wrath ?? 0) * 0.12)),
    cooldown: Math.round(base.cooldown * (tempo ? 80 : 100)) / 100,
    range: Math.round(base.range * (reach ? 1.25 : 1)),
  };
}
