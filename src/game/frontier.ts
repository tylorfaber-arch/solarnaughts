import type { ComputedHeroStats, HeroDefinition, TalentAspect, UpgradeNode } from './types.ts';

export const frontierIds = [
  'ysra',
  'ferren',
  'neris',
  'oren',
  'keth',
  'vhor',
  'silex',
  'mote',
  'rasp',
] as const;
export type FrontierId = (typeof frontierIds)[number];
export function isFrontier(id: string): id is FrontierId {
  return frontierIds.some((key) => key === id);
}

// Keep the twelve choices and their numerical effects in the same order for every kit.
const choices: [UpgradeNode['row'], UpgradeNode['icon'], string, string][] = [
  ['primary', 'damage', '+6 damage', 'Every third attack deals 40% more damage.'],
  ['primary', 'speed', '+20% attack speed', 'Gain 20% more range.'],
  ['primary', 'heal', '+12% life drain', 'Primary attacks pierce targets.'],
  ['skill1', 'damage', '+20% damage', ''],
  ['skill1', 'range', '+20% radius', 'Reach 25% farther.'],
  ['skill1', 'cooldown', '−1.2s cooldown', 'Casting grants a 24 HP shield.'],
  ['skill2', 'burst', '+24 damage', 'The pulse radius grows by 20%.'],
  ['skill2', 'shield', '−1.5s cooldown', ''],
  ['skill2', 'heal', 'Gain 24 HP on cast', 'Nearby allies also recover 24 HP.'],
  ['utility', 'speed', '+12% move speed', 'Gain an extra jump.'],
  ['utility', 'shield', '+65 health', 'Reduce incoming damage by 8%.'],
  ['utility', 'solar', '+1.5 Relic per second', 'Deal 20% more damage to structures.'],
];

const fieldTalent: Record<FrontierId, string> = {
  ysra: 'Chilled targets stay frozen for another 0.35s.',
  ferren: 'Kiln Bell ignites champions even on a cold hit.',
  neris: 'Heal teammates inside Undertow for 30 HP.',
  oren: 'Breach Ram stuns for another 0.3s.',
  keth: 'Add a fourth strike along the survey line.',
  vhor: 'Gravity Inversion launches champions higher.',
  silex: 'Fold Space refreshes Mirror Coat by 1s per champion hit.',
  mote: 'Add a fourth drone strike to the nest.',
  rasp: 'Cull deals its finishing bonus below 50% health.',
};

const signature: Record<FrontierId, string> = {
  ysra: 'Winter Veil clears slow effects on allies.',
  ferren: 'Temper converts another 15% of missing health into shield.',
  neris: 'Drowned Choir heals another 14 HP per enemy champion.',
  oren: 'Hold the Gate shields the entire group for 35 more HP.',
  keth: 'Reverse Thrust restores a jump.',
  vhor: 'Share 12 shield per consumed shot with nearby allies, up to six shots.',
  silex: 'Reflected shards pierce enemies.',
  mote: 'Hot Restart reduces Q cooldowns by another second.',
  rasp: 'Vault halves the remaining cooldown of Cull.',
};

function talents(id: FrontierId, aspect: TalentAspect, names: string[], paths: string[]): UpgradeNode[] {
  return choices.map(([row, icon, perRankText, text], i) => {
    const capstoneText =
      i === 3
        ? fieldTalent[id]
        : i === 2 && id === 'neris'
          ? 'Pearls heal allies for 6 more per champion or 2 more per smaller unit.'
          : i === 7
            ? signature[id]
            : i === 2 && id === 'oren'
              ? 'Life drain increases by another 6%.'
              : text;
    return {
      id: id + '_' + i,
      row,
      icon,
      aspect,
      name: names[i],
      archetype: paths[i % 3],
      maxRank: 1,
      cost: 220,
      perRankText,
      capstoneText,
      summary: perRankText + ' · ' + capstoneText,
    };
  });
}

const common = {
  maxJumps: 1,
  canHover: false,
  hoverGravityScale: 1,
  width: 40,
  height: 52,
  purity: 'purist',
} as const;

export const frontierHeroes: HeroDefinition[] = [
  {
    ...common,
    id: 'ysra',
    name: 'Abbess Ysra',
    codename: 'THE WINTER VOW',
    faction: 'Sacred Order',
    disciplineLabel: 'Human · Winter liturgy',
    role: 'Frost / Control',
    mobilityLabel: 'Snowstep',
    craftSummary:
      'Ysra kept vigil on the northern ice for nine winters. When the fleet came, the lake rose to answer her prayer.',
    portrait: '/src/assets/images/hero_ysra.jpg',
    accentColor: '#8DDCFF',
    secondaryColor: '#CEDAFF',
    baseHp: 262,
    baseSpeed: 258,
    jumpForce: 545,
    primary: {
      name: 'Rime Needle',
      keyLabel: 'LMB',
      cooldown: 0.32,
      icon: 'frost',
      description: 'A splinter of sacred ice slows its target for 0.65s.',
    },
    skill1: {
      name: 'Stillwater',
      keyLabel: 'Q',
      cooldown: 7,
      icon: 'stillwater',
      description: 'Ice erupts after 0.55s. Enemies already slowed when it lands freeze for 1.1s.',
    },
    skill2: {
      name: 'Winter Veil',
      keyLabel: 'E / SHIFT',
      cooldown: 10,
      icon: 'veil',
      description: 'Chill nearby enemies for 2s. Give yourself and nearby allies a 52 HP ice shield.',
    },
    upgrades: talents(
      'ysra',
      'sacred',
      [
        'Splinter',
        'North Wind',
        'Rime Kiss',
        'Whiteout',
        'Ice Shelf',
        'Quiet Lake',
        'Hail Choir',
        'Glacial Mantle',
        'Thaw',
        'Snowshoe',
        'Deep Winter',
        'Tithe of Ice',
      ],
      ['Hail', 'Glacier', 'Vigil']
    ),
  },
  {
    ...common,
    id: 'ferren',
    name: 'Brother Ferren',
    codename: 'THE LAST SMITH',
    faction: 'Sacred Order',
    disciplineLabel: 'Human · Order of the Flame',
    role: 'Fire / Brawler',
    mobilityLabel: 'Heavy stride',
    craftSummary:
      'Ferren carried a coal from the volcanic south to the abbey forge. His hands have burned with its sacred flame ever since.',
    portrait: '/src/assets/images/hero_ferren.jpg',
    accentColor: '#FF843F',
    secondaryColor: '#FCD34D',
    baseHp: 348,
    baseSpeed: 246,
    jumpForce: 525,
    width: 47,
    height: 54,
    primary: {
      name: 'Coalbrand',
      keyLabel: 'LMB',
      cooldown: 0.4,
      icon: 'coal',
      description: 'Hurl a short-range coal that burns for 2s. Repeated hits refresh the fire.',
    },
    skill1: {
      name: 'Kiln Bell',
      keyLabel: 'Q',
      cooldown: 6.8,
      icon: 'kiln',
      description: 'Call down a pillar of fire after 0.65s. Burning champions take 35 extra damage.',
    },
    skill2: {
      name: 'Temper',
      keyLabel: 'E / SHIFT',
      cooldown: 10,
      icon: 'temper',
      description: 'Ignite nearby enemies. Gain a shield worth 30 HP plus 30% of missing health.',
    },
    upgrades: talents(
      'ferren',
      'sacred',
      [
        'White Heat',
        'Bellows',
        'Kindling',
        'Crucible',
        'Wildfire',
        'Hot Iron',
        'Cinders',
        'Iron Skin',
        'Hearth',
        'Coal Walk',
        'Anvil',
        'Gilded Bell',
      ],
      ['Furnace', 'Blacksmith', 'Hearth']
    ),
  },
  {
    ...common,
    id: 'neris',
    name: 'Mother Neris',
    codename: 'THE TIDE BELOW',
    faction: 'Primordial Pact',
    disciplineLabel: 'Human · Covenant of the Deep',
    role: 'Displacement / Healer',
    mobilityLabel: 'Tide step',
    craftSummary:
      'Her chapel sank beneath the sea. Its congregation still sings, and Neris calls their voices through a single pearl.',
    portrait: '/src/assets/images/hero_neris.jpg',
    accentColor: '#DB9AF5',
    secondaryColor: '#5EEAD4',
    baseHp: 272,
    baseSpeed: 265,
    jumpForce: 558,
    primary: {
      name: 'Black Pearl',
      keyLabel: 'LMB',
      cooldown: 0.38,
      icon: 'pearl',
      description:
        'Pierce foes and drain life. Allies within 240 px of Neris heal 14 per champion hit or 5 per other unit.',
    },
    skill1: {
      name: 'Undertow',
      keyLabel: 'Q',
      cooldown: 8.5,
      icon: 'undertow',
      description: 'After 0.6s, drag champions toward the marked point and slow them for 1s.',
    },
    skill2: {
      name: 'Drowned Choir',
      keyLabel: 'E / SHIFT',
      cooldown: 10.5,
      icon: 'choir',
      description:
        'Hurt nearby enemies. Heal allies in the circle for 48 HP plus 18 per enemy champion caught.',
    },
    upgrades: talents(
      'neris',
      'primordial',
      [
        'Salt Wound',
        'Rip Current',
        'Blood Pearl',
        'Maelstrom',
        'High Water',
        'Drowned Bell',
        'Dirge',
        'Shell Ward',
        'Requiem',
        'Sea Foam',
        'Black Reef',
        'Sunken Gold',
      ],
      ['Dirge', 'Tide', 'Mercy']
    ),
  },
  {
    ...common,
    id: 'oren',
    name: 'Sir Oren',
    codename: 'THE RED GAUNTLET',
    faction: 'Xeno-Tech Legion',
    purity: 'hybrid',
    disciplineLabel: 'Naught · Forced conversion',
    role: 'Vanguard / Protector',
    mobilityLabel: 'Iron tread',
    craftSummary:
      'The Legion grafted a siege engine onto a captive knight. Oren broke his restraints and returned to guard the gates.',
    portrait: '/src/assets/images/hero_oren.jpg',
    accentColor: '#FF6258',
    secondaryColor: '#FECACA',
    baseHp: 380,
    baseSpeed: 242,
    jumpForce: 535,
    width: 48,
    height: 54,
    primary: {
      name: 'Piston Fist',
      keyLabel: 'LMB',
      cooldown: 0.45,
      icon: 'piston',
      description:
        'Drive a pressure wave through enemies at close range. Every third attack launches a wider wave.',
    },
    skill1: {
      name: 'Breach Ram',
      keyLabel: 'Q',
      cooldown: 6.5,
      icon: 'ram',
      description: 'Slam the ground just ahead after 0.22s, stunning enemies for 0.65s.',
    },
    skill2: {
      name: 'Hold the Gate',
      keyLabel: 'E / SHIFT',
      cooldown: 10,
      icon: 'gate',
      description: 'Repel nearby champions with a pressure blast. Shield allies in reach for 70 HP.',
    },
    upgrades: talents(
      'oren',
      'cyber',
      [
        'Ratchet',
        'Long Stroke',
        'Siphon',
        'Fault Line',
        'Piledriver',
        'Accumulator',
        'Backblast',
        'Reinforcement',
        'Field Repair',
        'Servos',
        'Plate Mail',
        'Battering Ram',
      ],
      ['Breach', 'Bastion', 'Rescue']
    ),
  },
  {
    ...common,
    id: 'keth',
    name: 'Keth',
    codename: 'THE SURVEYOR',
    faction: 'Xeno-Tech Legion',
    disciplineLabel: 'Invader · Survey construct',
    role: 'Artillery / Skirmisher',
    mobilityLabel: 'Double jump',
    craftSummary:
      'Keth maps the cathedral one fracture at a time. Its survey beams triangulate living targets as easily as masonry.',
    portrait: '/src/assets/images/hero_keth.jpg',
    accentColor: '#D7FA50',
    secondaryColor: '#E2E8F0',
    baseHp: 232,
    baseSpeed: 286,
    jumpForce: 522,
    maxJumps: 2,
    primary: {
      name: 'Tracer',
      keyLabel: 'LMB',
      cooldown: 0.21,
      icon: 'tracer',
      description: 'Fire a fast, narrow kinetic dart from long range.',
    },
    skill1: {
      name: 'Triangulate',
      keyLabel: 'Q',
      cooldown: 8,
      icon: 'triangulate',
      description: 'Three strikes march along your aim line, 0.22s apart. Move across the line to escape.',
    },
    skill2: {
      name: 'Reverse Thrust',
      keyLabel: 'E / SHIFT',
      cooldown: 8.8,
      icon: 'thrust',
      description: 'Blast nearby enemies and spring backward from your aim while deploying a 28 HP shield.',
    },
    upgrades: talents(
      'keth',
      'cyber',
      [
        'Bore',
        'Optics',
        'Nanites',
        'Fracture',
        'Wide Scan',
        'Feedback',
        'Exhaust',
        'Ceramic Shell',
        'Repair Swarm',
        'Vector Fins',
        'Carapace',
        'Survey Claim',
      ],
      ['Fracture', 'Survey', 'Swarm']
    ),
  },
  {
    ...common,
    id: 'vhor',
    name: 'Vhor',
    codename: 'THE WEIGHT OF WORLDS',
    faction: 'Xeno-Tech Legion',
    disciplineLabel: 'Invader · Gravity engine',
    role: 'Tank / Denial',
    mobilityLabel: 'Heavy stride',
    craftSummary:
      'The fleet folded a dead moon into a freight loader. The weight of a city barely registers on its scales.',
    portrait: '/src/assets/images/hero_vhor.jpg',
    accentColor: '#C583FF',
    secondaryColor: '#EAD6FF',
    baseHp: 396,
    baseSpeed: 225,
    jumpForce: 507,
    width: 50,
    height: 58,
    primary: {
      name: 'Mass Driver',
      description: 'A dense slug briefly slows the first enemy struck.',
      cooldown: 0.52,
      keyLabel: 'LMB',
      icon: 'massShot',
    },
    skill1: {
      name: 'Gravity Inversion',
      description: 'After 0.5s, launch enemy champions into the air and lock their controls for 0.55s.',
      cooldown: 8,
      keyLabel: 'Q',
      icon: 'invert',
    },
    skill2: {
      name: 'Event Horizon',
      description:
        'Crush nearby enemies and consume hostile shots in range. Gain 28 shield plus 18 per shot, up to six.',
      cooldown: 10,
      keyLabel: 'E / SHIFT',
      icon: 'horizon',
    },
    upgrades: talents(
      'vhor',
      'cyber',
      [
        'Mass',
        'Inertia',
        'Density',
        'Updraft',
        'Apogee',
        'Counterweight',
        'Collapse',
        'Plating',
        'Reclaim',
        'Flywheel',
        'Ballast',
        'Salvage',
      ],
      ['Weight', 'Orbit', 'Hull']
    ),
  },
  {
    ...common,
    id: 'silex',
    name: 'Silex',
    codename: 'THE GLASS HOUND',
    faction: 'Xeno-Tech Legion',
    disciplineLabel: 'Invader · Mirror chassis',
    role: 'Flanker / Counter',
    mobilityLabel: 'Double jump',
    craftSummary:
      'The first thing the watchmen saw was their own faces racing toward them over the rooftops.',
    portrait: '/src/assets/images/hero_silex.jpg',
    accentColor: '#48F4DE',
    secondaryColor: '#CDFFFA',
    baseHp: 239,
    baseSpeed: 321,
    jumpForce: 521,
    maxJumps: 2,
    height: 41,
    width: 49,
    primary: {
      name: 'Split Image',
      description:
        'Send a shard forward. Every third attack splits into a fan of three half-strength shards.',
      cooldown: 0.24,
      keyLabel: 'LMB',
      icon: 'glassShot',
    },
    skill1: {
      name: 'Fold Space',
      description: 'Blink to the marker after 0.28s, striking enemies on arrival. Stuns interrupt the blink.',
      cooldown: 7.4,
      keyLabel: 'Q',
      icon: 'fold',
    },
    skill2: {
      name: 'Mirror Coat',
      description:
        'Strike nearby enemies and reverse hostile shots in range as fresh mirror shards worth 22 damage each.',
      cooldown: 9,
      keyLabel: 'E / SHIFT',
      icon: 'mirror',
    },
    upgrades: talents(
      'silex',
      'cyber',
      [
        'Edge',
        'Refraction',
        'Prism',
        'Fold',
        'Parallax',
        'Afterimage',
        'Glare',
        'Silvering',
        'Polish',
        'Pursuit',
        'Laminate',
        'Facet',
      ],
      ['Prism', 'Chase', 'Mirror']
    ),
  },
  {
    ...common,
    id: 'mote',
    name: 'Mote',
    codename: 'THE THOUSAND',
    faction: 'Xeno-Tech Legion',
    disciplineLabel: 'Invader · Distributed hive',
    role: 'Support / Siege',
    mobilityLabel: 'Hover',
    craftSummary: 'A swarm of maintenance drones learned to vote. By a margin of one, it voted to invade.',
    portrait: '/src/assets/images/hero_mote.jpg',
    accentColor: '#FFB532',
    secondaryColor: '#FFE5A1',
    baseHp: 258,
    baseSpeed: 252,
    jumpForce: 522,
    canHover: true,
    hoverGravityScale: 0.16,
    primary: {
      name: 'Worker',
      description: 'Launch a drone that gently steers toward nearby enemy champions in front of it.',
      cooldown: 0.28,
      keyLabel: 'LMB',
      icon: 'worker',
    },
    skill1: {
      name: 'Hive Order',
      description:
        'Three drone strikes hit the same point 0.32s apart, starting after 0.42s. Leave the nest to escape.',
      cooldown: 8.7,
      keyLabel: 'Q',
      icon: 'hive',
    },
    skill2: {
      name: 'Hot Restart',
      description:
        'Shock nearby enemies, repair allies for 36 HP and reduce their remaining Q cooldowns by 2s, including yours.',
      cooldown: 12,
      keyLabel: 'E / SHIFT',
      icon: 'restart',
    },
    upgrades: talents(
      'mote',
      'cyber',
      [
        'Stinger',
        'Relay',
        'Leech',
        'Quorum',
        'Mesh',
        'Consensus',
        'Shock',
        'Insulation',
        'Spares',
        'Impeller',
        'Casing',
        'Harvest',
      ],
      ['Swarm', 'Relay', 'Repair']
    ),
  },
  {
    ...common,
    id: 'rasp',
    name: 'Rasp',
    codename: 'THE CARRION INDEX',
    faction: 'Xeno-Tech Legion',
    disciplineLabel: 'Invader · Reclamation drone',
    role: 'Finisher / Pursuit',
    mobilityLabel: 'Glide',
    craftSummary:
      'Rasp circles the battlefield cataloguing useful parts. The living keep moving and spoiling the count.',
    portrait: '/src/assets/images/hero_rasp.jpg',
    accentColor: '#FF4564',
    secondaryColor: '#FFAB91',
    baseHp: 267,
    baseSpeed: 284,
    jumpForce: 540,
    canHover: true,
    hoverGravityScale: 0.28,
    primary: {
      name: 'Steel Quill',
      description: 'Throw a quill that deals 12 extra damage to champions below 40% health.',
      cooldown: 0.37,
      keyLabel: 'LMB',
      icon: 'quill',
    },
    skill1: {
      name: 'Cull',
      description:
        'Strike after 0.38s for 44 extra damage against champions below 40% health. A champion kill resets Cull.',
      cooldown: 7.8,
      keyLabel: 'Q',
      icon: 'cull',
    },
    skill2: {
      name: 'Vault',
      description:
        'Blast nearby enemies, spring up in your aim direction and refill glide fuel. Hold jump to glide.',
      cooldown: 8.5,
      keyLabel: 'E / SHIFT',
      icon: 'vault',
    },
    upgrades: talents(
      'rasp',
      'cyber',
      [
        'Barb',
        'Launch',
        'Drain',
        'Count',
        'Span',
        'Scavenger',
        'Intake',
        'Mantle',
        'Recycle',
        'Winglet',
        'Keel',
        'Scrap',
      ],
      ['Talon', 'Wing', 'Harvest']
    ),
  },
];

// damage, reach and projectile speed, followed by Q damage/radius/reach and E damage/radius
const values: Record<FrontierId, number[]> = {
  ysra: [16, 445, 810, 62, 98, 410, 32, 156],
  ferren: [21, 275, 660, 68, 96, 320, 40, 135],
  neris: [17, 430, 710, 49, 130, 380, 41, 186],
  oren: [33, 132, 650, 54, 82, 110, 38, 146],
  vhor: [29, 236, 490, 50, 113, 310, 31, 164],
  silex: [14, 330, 950, 48, 83, 270, 36, 149],
  mote: [12, 435, 560, 25, 86, 405, 25, 220],
  rasp: [22, 312, 810, 57, 83, 360, 39, 140],
  keth: [11, 520, 1090, 34, 67, 480, 47, 120],
};

export function frontierStats(id: FrontierId, s: ComputedHeroStats) {
  const rank = (i: number) => Number(s.capstones[id + '_' + i]);
  const [damage, range, speed, q, qr, reach, e, er] = values[id];
  s.primaryDamage = damage + 6 * rank(0);
  s.primaryCooldown /= 1 + 0.2 * rank(1);
  s.primaryRange = range * (1 + 0.2 * rank(1));
  s.primaryProjectileSpeed = speed;
  s.primaryPierce = id === 'oren' || id === 'neris' || !!rank(2);
  s.lifestealRatio = (id === 'neris' ? 0.08 : 0) + (id === 'oren' ? 0.18 : 0.12) * rank(2);
  if (id === 'ferren') {
    s.primaryDotDuration = 2;
    s.primaryDotDps = 9;
  }
  s.skill1Damage = q * (1 + 0.2 * rank(3));
  s.skill1Slow = id === 'neris' ? 1 : 0.45;
  s.skill1Heal = id === 'neris' ? 30 * rank(3) : 0;
  s.skill1ExtraCount = id === 'keth' || id === 'mote' ? rank(3) : 0;
  s.skill1Stun = id === 'oren' ? 0.65 + 0.3 * rank(3) : id === 'vhor' ? 0.55 : 0;
  s.skill1Radius = qr * (1 + 0.2 * rank(4));
  s.skill1Range = reach * (1 + 0.25 * rank(4));
  s.skill1Cooldown -= 1.2 * rank(5);
  s.skill1ShieldAfter = 24 * rank(5);
  s.skill2Damage = e + 24 * rank(6);
  s.skill2Radius = er * (1 + 0.2 * rank(6));
  s.skill2Cooldown -= 1.5 * rank(7);
  s.skill2HealAlly = (id === 'neris' ? 48 : id === 'mote' ? 36 : 0) + 24 * rank(8);
  s.moveSpeed *= 1 + 0.12 * rank(9);
  s.extraJumps = rank(9);
  s.maxHp += 65 * rank(10);
  s.flatArmor = 0.08 * rank(10);
  s.passiveSolarPerSec += 1.5 * rank(11);
  s.towerDamageMult += 0.2 * rank(11);
}
