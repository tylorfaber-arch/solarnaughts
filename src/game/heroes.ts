import {isInvader} from './types.ts';
import { frontierHeroes, frontierStats, isFrontier } from './frontier.ts';
import type {
  AscensionInfusionDef,
  ComputedHeroStats,
  HeroDefinition,
  HeroId,
  SkillRowKey,
  UpgradeNode,
} from './types.ts';

export const KEY_ART_URL = '/src/assets/images/citadel_title_keyart_1795462454803.jpg';

const SERAPH_PORTRAIT = '/src/assets/images/hero_seraph9_1795462455777.jpg';
const KORAK_PORTRAIT = '/src/assets/images/hero_korak_1795462455331.jpg';
const VORG_PORTRAIT = '/src/assets/images/hero_vorg_1795462456095.jpg';
const BASTION_PORTRAIT = '/src/assets/images/hero_bastion_1795462455516.jpg';
const MARROW_PORTRAIT = '/src/assets/images/hero_marrowhook_1795462456608.jpg';
const VEXIA_PORTRAIT = '/src/assets/images/hero_vexia_1795462455518.jpg';
const XYLAR_PORTRAIT = '/src/assets/images/hero_xylar_1795462456090.jpg';
const CALDRIS_PORTRAIT = '/src/assets/images/hero_caldris_1795462456859.jpg';
const VESPRA_PORTRAIT = '/src/assets/images/hero_vespra_1795485514494.jpg';
const VALE_PORTRAIT = '/src/assets/images/hero_vale_1795485514159.jpg';

export const HERO_LIST: HeroDefinition[] = [
  {
    id: 'marrow',
    name: 'Marrow-Hook',
    codename: 'THE ABYSSAL BUTCHER',
    faction: 'Primordial Pact',
    purity: 'hybrid',
    disciplineLabel: 'Naught · Bound in chains',
    craftSummary: 'The Legion bolted a winch into a captive executioner. The priests of the Deep taught him what to drag back through the breach.',
    role: 'Hook Bruiser',
    mobilityLabel: 'Heavy Stride',
    portrait: MARROW_PORTRAIT,
    accentColor: '#10B981',
    secondaryColor: '#F59E0B',
    baseHp: 365,
    baseSpeed: 248,
    jumpForce: 548,
    maxJumps: 1,
    canHover: false,
    hoverGravityScale: 1,
    width: 44,
    height: 54,
    primary: {
      name: 'Plasma Cleaver',
      keyLabel: 'LMB',
      description: 'Sweeping close-range piercing cleave that slices through crowds and drains essence.',
      cooldown: 0.42,
      icon: 'grasp',
    },
    skill1: {
      name: 'Abyssal Chain Hook',
      keyLabel: 'Q',
      description: 'Launches a long-range barbed chain through platforms, stunning and yanking the first enemy straight to you.',
      cooldown: 7.8,
      icon: 'hook',
    },
    skill2: {
      name: 'Blight Furnace',
      keyLabel: 'E / SHIFT',
      description: 'Ignites a pressurized plague aura for 4.2s that continuously rots & slows nearby enemies while granting armor.',
      cooldown: 9.5,
      icon: 'rot',
    },
    upgrades: [
      {
        id: 'mh_p1',
        row: 'primary',
        aspect: 'cyber',
        archetype: 'Executioner',
        name: 'Serrated Gore-Saw',
        cost: 135,
        maxRank: 1,
        summary: 'Superheats cleaver teeth to tear into hooked prey.',
        perRankText: '+11 cleave damage',
        capstoneText: 'Cleaver strikes slow targets for 0.8s so hooked prey cannot escape.',
        icon: 'damage',
      },
      {
        id: 'mh_p2',
        row: 'primary',
        aspect: 'primordial',
        archetype: 'Plague Juggernaut',
        name: 'Butcher Feast',
        cost: 140,
        maxRank: 1,
        summary: 'Cleaver strikes siphon blood back into Marrow-Hook.',
        perRankText: '+22% life drain',
        capstoneText: 'Cleaving an enemy hero grants +30 Bone Shield per strike.',
        icon: 'heal',
      },
      {
        id: 'mh_p3',
        row: 'primary',
        aspect: 'cyber',
        archetype: 'Executioner',
        name: 'Pneumatic Rend',
        cost: 150,
        maxRank: 1,
        summary: 'Accelerates hydraulic swing pistons.',
        perRankText: '+25% swing speed',
        capstoneText: 'Every 3rd Cleaver unleashes a wide extended shock-cleave (+90px reach).',
        icon: 'speed',
      },
      {
        id: 'mh_q1',
        row: 'skill1',
        aspect: 'cyber',
        archetype: 'Sniper Hook',
        name: 'Abyssal Long-Spool',
        cost: 145,
        maxRank: 1,
        summary: 'Extends alien alloy chain length to snag enemies across lanes.',
        perRankText: '+180 hook range',
        capstoneText: 'Hook launches 35% faster and reels captured victims in rapidly.',
        icon: 'range',
      },
      {
        id: 'mh_q2',
        row: 'skill1',
        aspect: 'primordial',
        archetype: 'Plague Juggernaut',
        name: 'Gore-Claw Ignition',
        cost: 165,
        maxRank: 1,
        summary: 'Barbed bone claws shred flesh and extend capture stun.',
        perRankText: '+36 damage · +0.35s stun',
        capstoneText: 'Hooking an enemy hero automatically ignites a free 2.2s Blight Furnace.',
        icon: 'burst',
      },
      {
        id: 'mh_q3',
        row: 'skill1',
        aspect: 'cyber',
        archetype: 'Sniper Hook',
        name: 'Reset Winch',
        cost: 150,
        maxRank: 1,
        summary: 'Recycles chain recoil for relentless pick pressure.',
        perRankText: '−1.8s hook cooldown',
        capstoneText: 'Hooking an enemy champion immediately refunds 45% of Hook cooldown.',
        icon: 'cooldown',
      },
      {
        id: 'mh_e1',
        row: 'skill2',
        aspect: 'primordial',
        archetype: 'Plague Juggernaut',
        name: 'Pestilent Miasma',
        cost: 145,
        maxRank: 1,
        summary: 'Thickens blight fumes for wider, deadlier rot ticks.',
        perRankText: '+12 per tick · +36 radius',
        capstoneText: 'Blight Furnace siphons 35% of all rot damage dealt back as health.',
        icon: 'burst',
      },
      {
        id: 'mh_e2',
        row: 'skill2',
        aspect: 'cyber',
        archetype: 'Plague Juggernaut',
        name: 'Boiler Overpressure',
        cost: 155,
        maxRank: 1,
        summary: 'Reinforces chest boiler plating while Blight Furnace burns.',
        perRankText: '+20% armor · +1.5s duration',
        capstoneText: 'Gain +26% Move Speed while Blight Furnace is active to run prey down.',
        icon: 'shield',
      },
      {
        id: 'mh_e3',
        row: 'skill2',
        aspect: 'primordial',
        archetype: 'Executioner',
        name: 'Plague Vent',
        cost: 155,
        maxRank: 1,
        summary: 'Vents boiler heat faster between fights.',
        perRankText: '−2.1s Furnace cooldown',
        capstoneText: 'When Blight Furnace ends, it detonates in a 65 dmg toxic stun nova.',
        icon: 'special',
      },
      {
        id: 'mh_u1',
        row: 'utility',
        aspect: 'primordial',
        archetype: 'Plague Juggernaut',
        name: 'Stitched Flesh Heap',
        cost: 135,
        maxRank: 1,
        summary: 'Thickens grafted hide with raw primordial mass.',
        perRankText: '+85 max HP',
        capstoneText: 'Every enemy champion kill permanently adds +25 Max HP for the match.',
        icon: 'shield',
      },
      {
        id: 'mh_u2',
        row: 'utility',
        aspect: 'cyber',
        archetype: 'Sniper Hook',
        name: 'Hydraulic Vault Boots',
        cost: 130,
        maxRank: 1,
        summary: 'Upgrades heavy leg pistons for agile lane flanks.',
        perRankText: '+16% speed · +11% jump',
        capstoneText: 'Unlocks a 2nd Heavy Leap (Double Jump) for high-rafter hook ambushes.',
        icon: 'speed',
      },
      {
        id: 'mh_u3',
        row: 'utility',
        aspect: 'primordial',
        archetype: 'Plague Juggernaut',
        name: 'Carrion Harvester',
        cost: 120,
        maxRank: 1,
        summary: 'Harvests battle essence from the slaughterhouse floor.',
        perRankText: '+1.5 Relic/s · +4 HP/s',
        capstoneText: 'Every enemy creep kill instantly restores +18 HP to Marrow-Hook.',
        icon: 'solar',
      },
    ],
  },
  {
    id: 'seraph',
    name: 'Seraph-9',
    codename: 'CYBER-SERAPH',
    faction: 'Sacred Order',
    purity: 'hybrid',
    disciplineLabel: 'Naught · Vow of light',
    craftSummary: 'A cathedral healer volunteered for the ninth wing graft. Her engines carry her above the nave. The light that mends her allies comes from her vows.',
    role: 'Aerial support',
    mobilityLabel: 'Halo Hover',
    portrait: SERAPH_PORTRAIT,
    accentColor: '#F59E0B',
    secondaryColor: '#38BDF8',
    baseHp: 255,
    baseSpeed: 270,
    jumpForce: 560,
    maxJumps: 1,
    canHover: true,
    hoverGravityScale: 0.24,
    width: 34,
    height: 48,
    primary: {
      name: 'Radiant Glaive',
      keyLabel: 'LMB',
      description: 'Fires swift golden-cyan plasma lances—upgradeable for triple-shot Holy DPS or ally-mending light.',
      cooldown: 0.24,
      icon: 'spear',
    },
    skill1: {
      name: 'Judgment Spear',
      keyLabel: 'Q',
      description: 'Hurls a consecrated rail-spear that detonates in holy AoE—morph into Twin Lances or a Beacon of Grace.',
      cooldown: 6.5,
      icon: 'spear',
    },
    skill2: {
      name: 'Aegis Descent',
      keyLabel: 'E / SHIFT',
      description: 'Heal your group for 66 HP, shield yourself and repel nearby enemies.',
      cooldown: 10.5,
      icon: 'aegis',
    },
    upgrades: [
      {
        id: 'sr_p1',
        row: 'primary',
        aspect: 'sacred',
        archetype: 'Holy DPS',
        name: 'Sunforged Fan',
        cost: 135,
        maxRank: 1,
        summary: 'Infuses glaive lances with searing solar fire.',
        perRankText: '+6 glaive dmg',
        capstoneText: 'Every 3rd Radiant Glaive fires a 3-bolt golden spread volley.',
        icon: 'damage',
      },
      {
        id: 'sr_p2',
        row: 'primary',
        aspect: 'sacred',
        archetype: 'Sanctuary Support',
        name: 'Merciful Light',
        cost: 140,
        maxRank: 1,
        summary: 'Attunes glaive fire rate to soothe allied wounds.',
        perRankText: '+20% attack speed',
        capstoneText: 'Radiant Glaive passes through allies, healing +28 HP and granting +20 Shield.',
        icon: 'heal',
      },
      {
        id: 'sr_p3',
        row: 'primary',
        aspect: 'cyber',
        archetype: 'Holy DPS',
        name: 'Hard-Light Piercer',
        cost: 150,
        maxRank: 1,
        summary: 'Accelerates rail coils for long-range sky sniping.',
        perRankText: '+95 range · +110 bolt speed',
        capstoneText: 'Glaive bolts pierce straight through all enemies and slow for 0.6s.',
        icon: 'range',
      },
      {
        id: 'sr_q1',
        row: 'skill1',
        aspect: 'cyber',
        archetype: 'Holy DPS',
        name: 'Twin Lance Array',
        cost: 155,
        maxRank: 1,
        summary: 'Overcharges spear warheads for heavy sky-burst.',
        perRankText: '+28 spear dmg',
        capstoneText: 'Hurls 2 Judgment Spears side-by-side in a double rail volley.',
        icon: 'burst',
      },
      {
        id: 'sr_q2',
        row: 'skill1',
        aspect: 'sacred',
        archetype: 'Sanctuary Support',
        name: 'Beacon of Grace',
        cost: 145,
        maxRank: 1,
        summary: 'Turns Judgment Spear into a ranged lifesaving benediction.',
        perRankText: '-1.6s Spear CD',
        capstoneText: 'Spear detonation heals all nearby allies for +80 HP & +45 Shield.',
        icon: 'heal',
      },
      {
        id: 'sr_q3',
        row: 'skill1',
        aspect: 'sacred',
        archetype: 'Control',
        name: 'Pinning Consecration',
        cost: 145,
        maxRank: 1,
        summary: 'Widens consecrated shockwave around the spear impact.',
        perRankText: '+34 radius',
        capstoneText: 'Extends Spear stun by +0.65s and blasts victims skyward.',
        icon: 'special',
      },
      {
        id: 'sr_e1',
        row: 'skill2',
        aspect: 'sacred',
        archetype: 'Sanctuary Support',
        name: 'Archangel Choir',
        cost: 150,
        maxRank: 1,
        summary: 'Transforms Aegis Descent into an unstoppable team-wide barrier.',
        perRankText: '+55 shield · +42 ally heal',
        capstoneText: 'Grants EVERY nearby allied champion +90 Aegis Shield on cast.',
        icon: 'shield',
      },
      {
        id: 'sr_e2',
        row: 'skill2',
        aspect: 'cyber',
        archetype: 'Holy DPS',
        name: 'Wrathful Supernova',
        cost: 155,
        maxRank: 1,
        summary: 'Overloads halo capacitors for pure offensive devastation.',
        perRankText: '+38 blast dmg · +36 radius',
        capstoneText: 'Supernova adds +75 Holy burst damage & stuns enemies for 0.65s.',
        icon: 'burst',
      },
      {
        id: 'sr_e3',
        row: 'skill2',
        aspect: 'cyber',
        archetype: 'Holy DPS',
        name: 'Halo Reset Matrix',
        cost: 145,
        maxRank: 1,
        summary: 'Cycles halo thrusters rapidly for constant dive combos.',
        perRankText: '-2.2s Aegis CD',
        capstoneText: 'Casting Aegis Descent instantly resets Judgment Spear cooldown.',
        icon: 'cooldown',
      },
      {
        id: 'sr_u1',
        row: 'utility',
        aspect: 'cyber',
        archetype: 'Sky Mobility',
        name: 'Perpetual Seraph Wings',
        cost: 130,
        maxRank: 1,
        summary: 'Upgrades hard-light wing lift and flight agility.',
        perRankText: '+15% speed · +11% jump',
        capstoneText: 'Infinite Halo Hover — airborne hover fuel never depletes.',
        icon: 'speed',
      },
      {
        id: 'sr_u2',
        row: 'utility',
        aspect: 'sacred',
        archetype: 'Sanctuary Support',
        name: 'Martyr’s Aura',
        cost: 135,
        maxRank: 1,
        summary: 'Wards chassis with cathedral gold and gentle restoration.',
        perRankText: '+68 max HP · +4.5 HP/s',
        capstoneText: 'Passively pulses +14 HP healing every 2.5s to nearby injured allies.',
        icon: 'heal',
      },
      {
        id: 'sr_u3',
        row: 'utility',
        aspect: 'sacred',
        archetype: 'Holy DPS',
        name: 'Zealot’s Momentum',
        cost: 120,
        maxRank: 1,
        summary: 'Channels sacred zeal into rapid battlefield scaling.',
        perRankText: '+1.5 Relic/sec',
        capstoneText: 'Hero kills restore 25% HP and trim all ability cooldowns by 3.0s.',
        icon: 'solar',
      },
    ],
  },
  {
    id: 'korak',
    name: 'Korak',
    codename: 'PURE WITCH DOCTOR',
    faction: 'Primordial Pact',
    purity: 'purist',
    disciplineLabel: 'Human · Ancestor rites',
    craftSummary: 'Korak keeps the names of the drowned on beads of bone. His ancestors answer with a blessing for friends and a hex for intruders.',
    role: 'Spirit Healer / Hex',
    mobilityLabel: 'Spirit Glide',
    portrait: KORAK_PORTRAIT,
    accentColor: '#34D399',
    secondaryColor: '#A78BFA',
    baseHp: 245,
    baseSpeed: 258,
    jumpForce: 560,
    maxJumps: 1,
    canHover: true,
    hoverGravityScale: 0.28,
    width: 34,
    height: 48,
    primary: {
      name: 'Hex-Mender Wave',
      keyLabel: 'LMB',
      description: 'A piercing bolt heals allies for 21 HP and damages enemies.',
      cooldown: 0.27,
      icon: 'beam',
    },
    skill1: {
      name: 'Skull Spirit Totem',
      keyLabel: 'Q',
      description: 'A bone totem restores 22 HP every 0.65s and slows nearby enemies.',
      cooldown: 11.0,
      icon: 'totem',
    },
    skill2: {
      name: 'Ancestral Skulls',
      keyLabel: 'E / SHIFT',
      description: 'Summons an orbiting spirit skull (max 3) that spits curses; at 3 skulls, launches them all as exploding hexes.',
      cooldown: 5.0,
      icon: 'drone',
    },
    upgrades: [
      {
        id: 'kr_p1',
        row: 'primary',
        aspect: 'primordial',
        archetype: 'Spirit Healer',
        name: 'Swamp Balm',
        cost: 130,
        maxRank: 1,
        summary: 'Deepens ancestral spirit healing on allies.',
        perRankText: '+11 ally heal/bolt',
        capstoneText: 'Healing an ally also weaves a +26 Spirit Shield around them.',
        icon: 'heal',
      },
      {
        id: 'kr_p2',
        row: 'primary',
        aspect: 'primordial',
        archetype: 'Hex Shaman',
        name: 'Venom Fetish',
        cost: 135,
        maxRank: 1,
        summary: 'Sharpens ancestral curses against enemy champions.',
        perRankText: '+9 curse dmg',
        capstoneText: 'Hex-Mender bolts slow enemies for 0.85s and reach +100px farther.',
        icon: 'damage',
      },
      {
        id: 'kr_p3',
        row: 'primary',
        aspect: 'primordial',
        archetype: 'Spirit Healer',
        name: 'Symbiotic Chant',
        cost: 130,
        maxRank: 1,
        summary: 'Healing allied champions harvests bonus Relic Essence.',
        perRankText: '+5 Relic per ally heal',
        capstoneText: 'Healing a teammate with a bolt restores 50% of the HP actually healed to Korak.',
        icon: 'solar',
      },
      {
        id: 'kr_q1',
        row: 'skill1',
        aspect: 'primordial',
        archetype: 'Spirit Healer',
        name: 'Grand Ancestor Shrine',
        cost: 145,
        maxRank: 1,
        summary: 'Expands totem sanctuary aura and healing power.',
        perRankText: '+11 heal/tick · +42 radius',
        capstoneText: 'Totem pulses also grant +22 Spirit Shield to every ally inside.',
        icon: 'heal',
      },
      {
        id: 'kr_q2',
        row: 'skill1',
        aspect: 'primordial',
        archetype: 'Hex Shaman',
        name: 'Plague Juju Totem',
        cost: 155,
        maxRank: 1,
        summary: 'Turns the healing totem into a lethal cursed zone.',
        perRankText: '+24 enemy pulse dmg',
        capstoneText: 'Enemies inside the Totem suffer heavy curse burn & 1.5s slow per pulse.',
        icon: 'burst',
      },
      {
        id: 'kr_q3',
        row: 'skill1',
        aspect: 'primordial',
        archetype: 'Control',
        name: 'Eternal Bone Roots',
        cost: 145,
        maxRank: 1,
        summary: 'Extends totem lifespan and hastens recast.',
        perRankText: '+3.5s dur · -2.2s CD',
        capstoneText: 'When Totem expires or breaks, it bursts for +70 Ally Heal & 55 Enemy Dmg.',
        icon: 'cooldown',
      },
      {
        id: 'kr_e1',
        row: 'skill2',
        aspect: 'primordial',
        archetype: 'Hex Shaman',
        name: 'Vengeful Ancestors',
        cost: 155,
        maxRank: 1,
        summary: 'Empowers orbiting skulls and 3-skull barrage explosions.',
        perRankText: '+18 skull dmg',
        capstoneText: 'Orbiting skulls spit twice as fast & volley impacts stun for 0.45s.',
        icon: 'burst',
      },
      {
        id: 'kr_e2',
        row: 'skill2',
        aspect: 'primordial',
        archetype: 'Spirit Healer',
        name: 'Guardian Spirit Ward',
        cost: 145,
        maxRank: 1,
        summary: 'Summoning a skull weaves bone spirit armor.',
        perRankText: '+55 shield on cast',
        capstoneText: 'Each orbiting skull grants Korak +10% damage reduction (up to 30%).',
        icon: 'shield',
      },
      {
        id: 'kr_e3',
        row: 'skill2',
        aspect: 'primordial',
        archetype: 'Hex Shaman',
        name: 'Endless Séance',
        cost: 145,
        maxRank: 1,
        summary: 'Calls ancestral skulls back rapidly.',
        perRankText: '−1.4s skull cooldown',
        capstoneText: 'Launching a 3-skull volley immediately conjures 1 fresh skull.',
        icon: 'cooldown',
      },
      {
        id: 'kr_u1',
        row: 'utility',
        aspect: 'primordial',
        archetype: 'Spirit Healer',
        name: 'Bloodleaf Draught',
        cost: 125,
        maxRank: 1,
        summary: 'Fortifies shamanic vitality and organic regeneration.',
        perRankText: '+68 max HP · +5 HP/s',
        capstoneText: 'While below 45% HP, Korak’s natural regeneration triples.',
        icon: 'heal',
      },
      {
        id: 'kr_u2',
        row: 'utility',
        aspect: 'primordial',
        archetype: 'Spirit Glide',
        name: 'Wind-Walker Fetish',
        cost: 125,
        maxRank: 1,
        summary: 'Floats swiftly between cathedral lanes.',
        perRankText: '+16% speed · +11% jump',
        capstoneText: 'Infinite Spirit Glide — hover fuel never runs out mid-air.',
        icon: 'speed',
      },
      {
        id: 'kr_u3',
        row: 'utility',
        aspect: 'primordial',
        archetype: 'Spirit Healer',
        name: 'Tribal Conduit',
        cost: 120,
        maxRank: 1,
        summary: 'Channels pure primordial wealth.',
        perRankText: '+1.5 Relic/sec',
        capstoneText: 'Healing a teammate with a bolt trims Totem & Skull cooldowns by 0.4s.',
        icon: 'solar',
      },
    ],
  },
  {
    id: 'vorg',
    name: 'Vorg',
    codename: 'PURE WARLOCK',
    faction: 'Primordial Pact',
    purity: 'purist',
    disciplineLabel: 'Human · Abyssal covenant',
    craftSummary: 'Vorg swore his shadow to the god beneath the crypt. He walks through the dark between two heartbeats.',
    role: 'Rift Assassin',
    mobilityLabel: 'Double Jump',
    portrait: VORG_PORTRAIT,
    accentColor: '#A855F7',
    secondaryColor: '#34D399',
    baseHp: 215,
    baseSpeed: 318,
    jumpForce: 565,
    maxJumps: 2,
    canHover: false,
    hoverGravityScale: 1,
    width: 30,
    height: 44,
    primary: {
      name: 'Eldritch Bolts',
      keyLabel: 'LMB',
      description: 'Rapid-fire pure abyssal shards that shred isolated targets.',
      cooldown: 0.16,
      icon: 'burst',
    },
    skill1: {
      name: 'Rift Phase Dash',
      keyLabel: 'Q',
      description: 'Tears through space toward your cursor, slicing and briefly stunning every enemy crossed.',
      cooldown: 5.8,
      icon: 'dash',
    },
    skill2: {
      name: 'Soul Maelstrom',
      keyLabel: 'E / SHIFT',
      description: 'Unleashes a whirling tempest of pure warlock soulfire for 2.3s with bonus speed and armor.',
      cooldown: 9.2,
      icon: 'spin',
    },
    upgrades: [
      {
        id: 'vg_p1',
        row: 'primary',
        aspect: 'primordial',
        archetype: 'Rift Executioner',
        name: 'Twin Abyssal Shards',
        cost: 135,
        maxRank: 1,
        summary: 'Empowers every eldritch bolt.',
        perRankText: '+5 bolt damage',
        capstoneText: 'Every attack fires 2 parallel Eldritch Bolts for deadly close-range DPS.',
        icon: 'damage',
      },
      {
        id: 'vg_p2',
        row: 'primary',
        aspect: 'primordial',
        archetype: 'Rift Executioner',
        name: 'Pact Cadence',
        cost: 145,
        maxRank: 1,
        summary: 'Accelerates eldritch barrage tempo.',
        perRankText: '+26% attack speed',
        capstoneText: 'Every 5th Eldritch Bolt detonates in a 56px occult splash burst.',
        icon: 'speed',
      },
      {
        id: 'vg_p3',
        row: 'primary',
        aspect: 'primordial',
        archetype: 'Soul Drain',
        name: 'Leeching Pact',
        cost: 150,
        maxRank: 1,
        summary: 'Eldritch bolts drain enemy essence into health.',
        perRankText: '+22% life drain',
        capstoneText: 'Overhealing from lifesteal converts into an Occult Shield (up to 85).',
        icon: 'heal',
      },
      {
        id: 'vg_q1',
        row: 'skill1',
        aspect: 'primordial',
        archetype: 'Rift Executioner',
        name: 'Rift Executioner',
        cost: 155,
        maxRank: 1,
        summary: 'Turns Phase Dash into a lethal assassination finisher.',
        perRankText: '+36 dash damage',
        capstoneText: 'Deals +60 bonus execute damage to enemies below 45% HP.',
        icon: 'burst',
      },
      {
        id: 'vg_q2',
        row: 'skill1',
        aspect: 'primordial',
        archetype: 'Control',
        name: 'Hex Paralysis',
        cost: 155,
        maxRank: 1,
        summary: 'Extends dash stun and weaves a pact-ward.',
        perRankText: '+0.36s stun · +68 shield',
        capstoneText: 'Exiting Rift Dash detonates a 78px void shockwave at your arrival point.',
        icon: 'shield',
      },
      {
        id: 'vg_q3',
        row: 'skill1',
        aspect: 'primordial',
        archetype: 'Rift Executioner',
        name: 'Flicker Reset',
        cost: 150,
        maxRank: 1,
        summary: 'Rift Dash recovers at blinding speed.',
        perRankText: '−1.6s dash cooldown',
        capstoneText: 'Scoring an enemy hero kill instantly resets Rift Phase Dash cooldown.',
        icon: 'cooldown',
      },
      {
        id: 'vg_e1',
        row: 'skill2',
        aspect: 'primordial',
        archetype: 'Soul Drain',
        name: 'Devouring Tempest',
        cost: 160,
        maxRank: 1,
        summary: 'Burns harder across a wider soulfire maelstrom.',
        perRankText: '+15 per tick · +32 radius',
        capstoneText: 'Soul Maelstrom heals Vorg for 30% of all whirlwind damage dealt.',
        icon: 'burst',
      },
      {
        id: 'vg_e2',
        row: 'skill2',
        aspect: 'primordial',
        archetype: 'Rift Executioner',
        name: 'Wraith Momentum',
        cost: 145,
        maxRank: 1,
        summary: 'Longer whirlwind with faster pursuit speed.',
        perRankText: '+0.8s duration · +24% speed',
        capstoneText: 'Maelstrom ticks slow every enemy caught inside by 42%.',
        icon: 'speed',
      },
      {
        id: 'vg_e3',
        row: 'skill2',
        aspect: 'primordial',
        archetype: 'Soul Drain',
        name: 'Pact Carapace',
        cost: 150,
        maxRank: 1,
        summary: 'Hardens warlock aura during Maelstrom.',
        perRankText: '+26% armor',
        capstoneText: 'Activating Soul Maelstrom immediately grants +75 Occult Shield.',
        icon: 'shield',
      },
      {
        id: 'vg_u1',
        row: 'utility',
        aspect: 'primordial',
        archetype: 'Mobility',
        name: 'Triple Shadowstep',
        cost: 135,
        maxRank: 1,
        summary: 'Raises base agility for relentless aerial flanks.',
        perRankText: '+15% speed · +11% jump',
        capstoneText: 'Unlocks a 3rd Mid-Air Jump for unmatched vertical outplays.',
        icon: 'speed',
      },
      {
        id: 'vg_u2',
        row: 'utility',
        aspect: 'primordial',
        archetype: 'Soul Drain',
        name: 'Blood Chalice',
        cost: 130,
        maxRank: 1,
        summary: 'Fortifies fragile occult vessel.',
        perRankText: '+65 max HP',
        capstoneText: 'Champion kills immediately restore +90 HP to sustain dive streaks.',
        icon: 'heal',
      },
      {
        id: 'vg_u3',
        row: 'utility',
        aspect: 'primordial',
        archetype: 'Rift Executioner',
        name: 'Soul Siphon Tithe',
        cost: 120,
        maxRank: 1,
        summary: 'Passively siphons Relic Essence from the crypt.',
        perRankText: '+1.5 Relic/sec',
        capstoneText: 'Enemy creep kills trim both Rift Dash & Maelstrom CDs by 0.35s.',
        icon: 'solar',
      },
    ],
  },
  {
    id: 'bastion',
    name: 'Brother Bastion',
    codename: 'PURE TEMPLAR',
    faction: 'Sacred Order',
    purity: 'purist',
    disciplineLabel: 'Human · Sunlit Order',
    craftSummary: 'Bastion bears a great censer cast from the first cathedral bell. His order’s litany turns incense to holy fire.',
    role: 'Holy Tank / Artillery',
    mobilityLabel: 'Iron Vanguard',
    portrait: BASTION_PORTRAIT,
    accentColor: '#FBBF24',
    secondaryColor: '#EF4444',
    baseHp: 345,
    baseSpeed: 242,
    jumpForce: 548,
    maxJumps: 1,
    canHover: false,
    hoverGravityScale: 1,
    width: 42,
    height: 52,
    primary: {
      name: 'Censer of Dawn',
      keyLabel: 'LMB',
      description: 'Cast a bouncing ember from a blessed censer. It bursts into holy fire on impact.',
      cooldown: 0.56,
      icon: 'censerLight',
    },
    skill1: {
      name: 'Saint’s Grasp',
      keyLabel: 'Q',
      description: 'Call down a great hand of light in front of you. It crushes enemies and heals you on hit.',
      cooldown: 7.5,
      icon: 'grasp',
    },
    skill2: {
      name: 'Divine Reckoning',
      keyLabel: 'E / SHIFT',
      description: 'Channels blazing faith for 2.75s with heavy armor, then erupts in a massive holy shockwave.',
      cooldown: 12.5,
      icon: 'meltdown',
    },
    upgrades: [
      {
        id: 'bs_p1',
        row: 'primary',
        aspect: 'sacred',
        archetype: 'Holy Artillery',
        name: 'Cathedral Barrage',
        cost: 140,
        maxRank: 1,
        summary: 'Increases consecrated ember impact and splash.',
        perRankText: '+10 damage · +24 splash',
        capstoneText: 'Cast two bouncing embers in staggered arcs.',
        icon: 'damage',
      },
      {
        id: 'bs_p2',
        row: 'primary',
        aspect: 'sacred',
        archetype: 'Holy Artillery',
        name: 'Siege Bombard',
        cost: 145,
        maxRank: 1,
        summary: 'Casts censer embers rapidly down lanes.',
        perRankText: '+25% attack speed',
        capstoneText: 'Embers bounce twice & deal +30% bonus damage to Towers and Cores.',
        icon: 'speed',
      },
      {
        id: 'bs_p3',
        row: 'primary',
        aspect: 'sacred',
        archetype: 'Sanctuary Tank',
        name: 'Consecrated Balm',
        cost: 150,
        maxRank: 1,
        summary: 'Holy fire coats the ground in slowing holy oil.',
        perRankText: '+1.1s slow',
        capstoneText: 'Holy embers heal nearby allied champions for +16 HP.',
        icon: 'heal',
      },
      {
        id: 'bs_q1',
        row: 'skill1',
        aspect: 'sacred',
        archetype: 'Raid Boss',
        name: 'Martyr’s Vow',
        cost: 160,
        maxRank: 1,
        summary: 'Killing creeps or heroes with Grasp permanently raises Max HP.',
        perRankText: '+22 max HP on a killing cast',
        capstoneText: 'Gain 25 Relic on a killing cast. Champion kills raise the HP bonus to 38.',
        icon: 'special',
      },
      {
        id: 'bs_q2',
        row: 'skill1',
        aspect: 'sacred',
        archetype: 'Raid Boss',
        name: 'Blessed Banquet',
        cost: 145,
        maxRank: 1,
        summary: 'Boosts Grasp crushing damage and self-heal.',
        perRankText: '+34 damage · +42 heal',
        capstoneText: 'Grasping an enemy hero stuns them for 0.65s & grants +55 Shield.',
        icon: 'heal',
      },
      {
        id: 'bs_q3',
        row: 'skill1',
        aspect: 'sacred',
        archetype: 'Control',
        name: 'Inquisitorial Grip',
        cost: 140,
        maxRank: 1,
        summary: 'Cuts Grasp cooldown for constant frontline sustain.',
        perRankText: '−2s Grasp cooldown',
        capstoneText: 'Expands Saint’s Grasp radius by 55px in a wide frontal sweep.',
        icon: 'cooldown',
      },
      {
        id: 'bs_e1',
        row: 'skill2',
        aspect: 'sacred',
        archetype: 'Holy Artillery',
        name: 'Judgment Day',
        cost: 165,
        maxRank: 1,
        summary: 'Massively amplifies Divine Reckoning explosion.',
        perRankText: '+60 damage · +44 radius',
        capstoneText: 'Detonation also heals every nearby ally for +70 HP.',
        icon: 'burst',
      },
      {
        id: 'bs_e2',
        row: 'skill2',
        aspect: 'sacred',
        archetype: 'Raid Boss',
        name: 'Unbreakable Faith',
        cost: 150,
        maxRank: 1,
        summary: 'Near-impenetrable armor while channeling Reckoning.',
        perRankText: '+24% channel armor',
        capstoneText: 'Grants +120 Sanctuary Shield immediately upon channeling.',
        icon: 'shield',
      },
      {
        id: 'bs_e3',
        row: 'skill2',
        aspect: 'sacred',
        archetype: 'Dive Tank',
        name: 'Crusader Surge',
        cost: 145,
        maxRank: 1,
        summary: 'Surge forward rapidly while glowing with wrath.',
        perRankText: '+32% channel movement speed',
        capstoneText: 'Cuts Divine Reckoning fuse time by 0.65s for surprise dives.',
        icon: 'speed',
      },
      {
        id: 'bs_u1',
        row: 'utility',
        aspect: 'sacred',
        archetype: 'Raid Boss',
        name: 'Reliquary Colossus',
        cost: 135,
        maxRank: 1,
        summary: 'Massive base health fortification.',
        perRankText: '+100 max HP',
        capstoneText: 'Permanently grants +12% flat Sacred Armor against all damage.',
        icon: 'shield',
      },
      {
        id: 'bs_u2',
        row: 'utility',
        aspect: 'sacred',
        archetype: 'Dive Tank',
        name: 'Pilgrim’s Leap',
        cost: 130,
        maxRank: 1,
        summary: 'Improved lane rotation and vertical reach.',
        perRankText: '+15% speed · +11% jump',
        capstoneText: 'Unlocks a 2nd Heavy Leap (Double Jump) for high-rafter dives.',
        icon: 'speed',
      },
      {
        id: 'bs_u3',
        row: 'utility',
        aspect: 'sacred',
        archetype: 'Raid Boss',
        name: 'Vigilant Prayer',
        cost: 120,
        maxRank: 1,
        summary: 'Continuous holy regeneration and Relic tithe.',
        perRankText: '+5.5 HP/s · +1.5 Relic/s',
        capstoneText: 'Out of combat, health regeneration triples.',
        icon: 'heal',
      },
    ],
  },
  {
    id: 'vexia',
    name: 'Sister Vexia',
    codename: 'XENO-INQUISITOR',
    faction: 'Sacred Order',
    purity: 'hybrid',
    disciplineLabel: 'Naught · Chosen graft',
    craftSummary: 'Vexia took the sight from a fallen scout and had it grafted to her eye. She still blesses every bolt before the hunt.',
    role: 'Marksman / Siege',
    mobilityLabel: 'Double Jump',
    portrait: VEXIA_PORTRAIT,
    accentColor: '#F43F5E',
    secondaryColor: '#38BDF8',
    baseHp: 250,
    baseSpeed: 278,
    jumpForce: 560,
    maxJumps: 2,
    canHover: false,
    hoverGravityScale: 1,
    width: 32,
    height: 46,
    primary: {
      name: 'Rail-Crossbow',
      keyLabel: 'LMB',
      description: 'Crisp high-velocity consecrated rail bolts built for sustained DPS and tower siege.',
      cooldown: 0.22,
      icon: 'gun',
    },
    skill1: {
      name: 'Brimstone Cluster',
      keyLabel: 'Q',
      description: 'Hurls bouncing consecrated incendiary charges that detonate in fiery AoE.',
      cooldown: 6.8,
      icon: 'dynamite',
    },
    skill2: {
      name: 'Holo-Seraph Ram',
      keyLabel: 'E / SHIFT',
      description: 'Deploys an armored holographic charger that bulldozes enemies down the lane.',
      cooldown: 11.0,
      icon: 'bull',
    },
    upgrades: [
      {
        id: 'vx_p1',
        row: 'primary',
        aspect: 'cyber',
        archetype: 'Marksman',
        name: 'Tungsten Piercers',
        cost: 135,
        maxRank: 1,
        summary: 'Hardened alien bolts punch deeper through armor.',
        perRankText: '+6 bolt damage',
        capstoneText: 'Rail-Crossbow bolts pierce straight through creep waves and heroes.',
        icon: 'damage',
      },
      {
        id: 'vx_p2',
        row: 'primary',
        aspect: 'cyber',
        archetype: 'Marksman',
        name: 'Overclocked Rail',
        cost: 145,
        maxRank: 1,
        summary: 'Boosts rail-crossbow cyclic rate.',
        perRankText: '+25% attack speed',
        capstoneText: 'Every 3rd bolt deals +22 shock damage and slows targets for 0.65s.',
        icon: 'speed',
      },
      {
        id: 'vx_p3',
        row: 'primary',
        aspect: 'sacred',
        archetype: 'Demolition Siege',
        name: 'Inquisition Rockets',
        cost: 155,
        maxRank: 1,
        summary: 'Extends crossbow rail reach for safe siege.',
        perRankText: '+85 range',
        capstoneText: 'Every 4th shot launches a homing Sacred Micro-Missile (34 AoE dmg).',
        icon: 'special',
      },
      {
        id: 'vx_q1',
        row: 'skill1',
        aspect: 'sacred',
        archetype: 'Demolition Siege',
        name: 'Tri-Brimstone Fan',
        cost: 155,
        maxRank: 1,
        summary: 'Packs heavier explosive charges into each canister.',
        perRankText: '+18 bomb damage',
        capstoneText: 'Throws 3 Brimstone Cluster charges in a wide carpet-bombing fan.',
        icon: 'special',
      },
      {
        id: 'vx_q2',
        row: 'skill1',
        aspect: 'sacred',
        archetype: 'Demolition Siege',
        name: 'Sanctified Napalm',
        cost: 145,
        maxRank: 1,
        summary: 'Bigger blast radius and searing fire damage.',
        perRankText: '+18 damage · +32 radius',
        capstoneText: 'Brimstone blasts stun enemies for 0.45s and scorch Towers for +25%.',
        icon: 'burst',
      },
      {
        id: 'vx_q3',
        row: 'skill1',
        aspect: 'cyber',
        archetype: 'Marksman',
        name: 'Recoil Vault Rig',
        cost: 140,
        maxRank: 1,
        summary: 'Shorter cluster cooldown for constant kiting.',
        perRankText: '−1.7s Cluster cooldown',
        capstoneText: 'Throwing Brimstone launches Vexia backward in a vault with +45 Shield.',
        icon: 'cooldown',
      },
      {
        id: 'vx_e1',
        row: 'skill2',
        aspect: 'cyber',
        archetype: 'Demolition Siege',
        name: 'Siege Dreadnought Ram',
        cost: 155,
        maxRank: 1,
        summary: 'Holo-Seraph carries heavy shield plating and ram force.',
        perRankText: '+120 HP · +22 ram damage',
        capstoneText: 'Holo-Seraph lasts +2.5s longer and hammers towers for double siege ticks.',
        icon: 'shield',
      },
      {
        id: 'vx_e2',
        row: 'skill2',
        aspect: 'sacred',
        archetype: 'Demolition Siege',
        name: 'Martyr Detonation',
        cost: 150,
        maxRank: 1,
        summary: 'Amplifies Holo-Seraph knockback shove across lanes.',
        perRankText: '+140 knockback',
        capstoneText: 'Holo-Seraph explodes in a 95 dmg holy stun nova when expired or broken.',
        icon: 'burst',
      },
      {
        id: 'vx_e3',
        row: 'skill2',
        aspect: 'cyber',
        archetype: 'Marksman',
        name: 'Holo Relay Overcharge',
        cost: 140,
        maxRank: 1,
        summary: 'Re-deploys Holo-Seraph far more often.',
        perRankText: '−2.6s Ram cooldown',
        capstoneText: 'Casting Holo-Seraph grants Vexia +55 Shield & resets Brimstone CD by 2s.',
        icon: 'cooldown',
      },
      {
        id: 'vx_u1',
        row: 'utility',
        aspect: 'cyber',
        archetype: 'Marksman',
        name: 'Graviton Vault Boots',
        cost: 130,
        maxRank: 1,
        summary: 'Crisper strafe speed and double-jump height.',
        perRankText: '+15% speed · +11% jump',
        capstoneText: 'Unlocks a 3rd Tactical Air-Jump for high-rafter crossfire angles.',
        icon: 'speed',
      },
      {
        id: 'vx_u2',
        row: 'utility',
        aspect: 'sacred',
        archetype: 'Marksman',
        name: 'Witch-Hunter’s Ward',
        cost: 130,
        maxRank: 1,
        summary: 'Wards inquisitor cloak against stray fire.',
        perRankText: '+65 max HP',
        capstoneText: 'Hero kills grant +80 Shield and +30 bonus Relic Essence.',
        icon: 'shield',
      },
      {
        id: 'vx_u3',
        row: 'utility',
        aspect: 'sacred',
        archetype: 'Demolition Siege',
        name: 'Sanctioned Demolition',
        cost: 120,
        maxRank: 1,
        summary: 'Accelerates Relic Essence trickle.',
        perRankText: '+1.5 Relic/sec',
        capstoneText: 'Deals +22% bonus Primary damage to Reliquary Towers & Ancient Cores.',
        icon: 'solar',
      },
    ],
  },
  {
    id: 'xylar',
    name: 'Xylar',
    codename: 'PURE XENO-TECH',
    faction: 'Xeno-Tech Legion',
    purity: 'purist',
    disciplineLabel: 'Invader · Infiltration unit',
    craftSummary: 'Xylar bends light around a chitin shell. A gravity projector gathers prey within reach of paired hard-light blades.',
    role: 'Stealth / Control',
    mobilityLabel: 'Double Jump',
    portrait: XYLAR_PORTRAIT,
    accentColor: '#38BDF8',
    secondaryColor: '#818CF8',
    baseHp: 210,
    baseSpeed: 326,
    jumpForce: 575,
    maxJumps: 2,
    canHover: false,
    hoverGravityScale: 1,
    width: 30,
    height: 44,
    primary: {
      name: 'Twin Plasma Daggers',
      keyLabel: 'LMB',
      description: 'Hyper-fast hard-light alien daggers that shred targets up close.',
      cooldown: 0.14,
      icon: 'burst',
    },
    skill1: {
      name: 'Gravity Singularity',
      keyLabel: 'Q',
      description: 'Launches an alien sphere that deploys a 2.6s black-hole vortex pulling enemies inward and crushing them.',
      cooldown: 8.2,
      icon: 'vortex',
    },
    skill2: {
      name: 'Phase-Shift Cloak',
      keyLabel: 'E / SHIFT',
      description: 'Bend light for 3.6s and move 32% faster. The next strike releases a critical burst.',
      cooldown: 9.5,
      icon: 'cloak',
    },
    upgrades: [
      {
        id: 'xy_p1',
        row: 'primary',
        aspect: 'cyber',
        archetype: 'Stealth Assassin',
        name: 'Twin Hard-Light Edges',
        cost: 135,
        maxRank: 1,
        summary: 'Raises plasma dagger damage.',
        perRankText: '+5 dagger damage',
        capstoneText: 'Throws 2 converging plasma daggers on every attack.',
        icon: 'damage',
      },
      {
        id: 'xy_p2',
        row: 'primary',
        aspect: 'cyber',
        archetype: 'Stealth Assassin',
        name: 'Neural Overdrive',
        cost: 145,
        maxRank: 1,
        summary: 'Pushes dagger throw speed to blur levels.',
        perRankText: '+26% attack speed',
        capstoneText: 'Plasma daggers pierce straight through enemy lines.',
        icon: 'speed',
      },
      {
        id: 'xy_p3',
        row: 'primary',
        aspect: 'cyber',
        archetype: 'Gravity Control',
        name: 'Nano-Siphon Blades',
        cost: 150,
        maxRank: 1,
        summary: 'Recovers bio-mass from plasma strikes.',
        perRankText: '+22% life drain',
        capstoneText: 'Each dagger hit trims Gravity Singularity cooldown by 0.15s.',
        icon: 'heal',
      },
      {
        id: 'xy_q1',
        row: 'skill1',
        aspect: 'cyber',
        archetype: 'Gravity Control',
        name: 'Event Horizon Collapse',
        cost: 155,
        maxRank: 1,
        summary: 'Expands gravity well pull radius and crush damage.',
        perRankText: '+15 per tick · +40 radius',
        capstoneText: 'When Singularity expires, it implodes for 70 burst dmg & 0.6s stun.',
        icon: 'burst',
      },
      {
        id: 'xy_q2',
        row: 'skill1',
        aspect: 'cyber',
        archetype: 'Gravity Control',
        name: 'Chrono-Stasis Well',
        cost: 150,
        maxRank: 1,
        summary: 'Singularity lasts longer and locks foes inside.',
        perRankText: '+1.2s duration · +0.85s slow',
        capstoneText: 'Vortex gravitational pull strength increases by +60%.',
        icon: 'range',
      },
      {
        id: 'xy_q3',
        row: 'skill1',
        aspect: 'cyber',
        archetype: 'Gravity Control',
        name: 'Zero-Point Core',
        cost: 145,
        maxRank: 1,
        summary: 'Recharges Singularity rapidly.',
        perRankText: '−2s Vortex cooldown',
        capstoneText: 'Launching Singularity immediately wraps Xylar in +55 Xeno Shield.',
        icon: 'cooldown',
      },
      {
        id: 'xy_e1',
        row: 'skill2',
        aspect: 'cyber',
        archetype: 'Stealth Assassin',
        name: 'Quantum Backstab',
        cost: 165,
        maxRank: 1,
        summary: 'Massively amplifies Phase Cloak ambush burst.',
        perRankText: '+50 ambush damage',
        capstoneText: 'Phase Strike stuns the victim for 0.75s in a golden plasma blast.',
        icon: 'burst',
      },
      {
        id: 'xy_e2',
        row: 'skill2',
        aspect: 'cyber',
        archetype: 'Stealth Assassin',
        name: 'Phase Regeneration',
        cost: 150,
        maxRank: 1,
        summary: 'Longer stealth duration and protective shimmer shield.',
        perRankText: '+1.4s cloak · +68 shield',
        capstoneText: 'While cloaked, Xylar rapidly regenerates +22 HP per second.',
        icon: 'shield',
      },
      {
        id: 'xy_e3',
        row: 'skill2',
        aspect: 'cyber',
        archetype: 'Stealth Assassin',
        name: 'Ghost Protocol Reset',
        cost: 150,
        maxRank: 1,
        summary: 'Re-cloak quickly between assassinations.',
        perRankText: '−2.2s Cloak cooldown',
        capstoneText: 'Scoring an enemy hero kill instantly resets Phase-Shift Cloak.',
        icon: 'cooldown',
      },
      {
        id: 'xy_u1',
        row: 'utility',
        aspect: 'cyber',
        archetype: 'Mobility',
        name: 'Hyper-Tendons',
        cost: 135,
        maxRank: 1,
        summary: 'Peak sprint and vertical leap agility.',
        perRankText: '+16% speed · +11% jump',
        capstoneText: 'Unlocks a 3rd Alien Mid-Air Leap for relentless escapes and chases.',
        icon: 'speed',
      },
      {
        id: 'xy_u2',
        row: 'utility',
        aspect: 'cyber',
        archetype: 'Gravity Control',
        name: 'Chitin Weave',
        cost: 130,
        maxRank: 1,
        summary: 'Reinforces alien exoskeleton.',
        perRankText: '+65 max HP',
        capstoneText: 'Permanently grants +10% flat Xeno Armor against all damage.',
        icon: 'shield',
      },
      {
        id: 'xy_u3',
        row: 'utility',
        aspect: 'cyber',
        archetype: 'Stealth Assassin',
        name: 'Xeno Trophy Siphon',
        cost: 120,
        maxRank: 1,
        summary: 'Passive Relic energy siphoning.',
        perRankText: '+1.5 Relic/sec',
        capstoneText: 'Every enemy champion kill awards +45 bonus Relic Essence.',
        icon: 'solar',
      },
    ],
  },
  {
    id: 'caldris',
    name: 'Arch-Lich Caldris',
    codename: 'CYBER-NECROMANCER',
    faction: 'Xeno-Tech Legion',
    purity: 'hybrid',
    disciplineLabel: 'Naught · Willing defector',
    craftSummary: 'Once the keeper of the royal tombs, Caldris traded his body for a link to the fleet. His funeral rites now call the dead into iron frames.',
    role: 'Artillery / Summoner',
    mobilityLabel: 'Grave Float',
    portrait: CALDRIS_PORTRAIT,
    accentColor: '#2DD4BF',
    secondaryColor: '#C084FC',
    baseHp: 235,
    baseSpeed: 256,
    jumpForce: 555,
    maxJumps: 1,
    canHover: true,
    hoverGravityScale: 0.22,
    width: 34,
    height: 50,
    primary: {
      name: 'Soul-Rail Orb',
      keyLabel: 'LMB',
      description: 'Launches piercing necro-plasma spheres that carve straight through enemy waves and heroes.',
      cooldown: 0.42,
      icon: 'orbital',
    },
    skill1: {
      name: 'Orbital Smite',
      keyLabel: 'Q',
      description: 'Targets your cursor for a 0.85s uplink, then drops a devastating sky-laser pillar that stuns and scorches.',
      cooldown: 8.5,
      icon: 'orbital',
    },
    skill2: {
      name: 'Bone-Borg Guard',
      keyLabel: 'E / SHIFT',
      description: 'Raises 2 armored cyber-undead troopers at your position to push lanes while granting a necro-shield.',
      cooldown: 13.0,
      icon: 'undead',
    },
    upgrades: [
      {
        id: 'cd_p1',
        row: 'primary',
        aspect: 'primordial',
        archetype: 'Orbital Artillery',
        name: 'Wailing Nova Core',
        cost: 140,
        maxRank: 1,
        summary: 'Infuses Soul-Rail Orbs with heavier spectral decay.',
        perRankText: '+9 orb damage',
        capstoneText: 'Soul-Rail Orbs explode at max range in a 75px spectral detonation.',
        icon: 'damage',
      },
      {
        id: 'cd_p2',
        row: 'primary',
        aspect: 'cyber',
        archetype: 'Undead Commander',
        name: 'Necro-Mend Capacitor',
        cost: 145,
        maxRank: 1,
        summary: 'Fires Soul-Rail Orbs faster and farther down lanes.',
        perRankText: '+25% attack speed · +115 range',
        capstoneText: 'Orbs repair allied Bone-Borgs & creeps they pass through (+26 HP).',
        icon: 'heal',
      },
      {
        id: 'cd_p3',
        row: 'primary',
        aspect: 'primordial',
        archetype: 'Control',
        name: 'Death’s Chill',
        cost: 150,
        maxRank: 1,
        summary: 'Piercing orbs chill and slow enemies struck.',
        perRankText: '+1.15s slow',
        capstoneText: 'Soul-Rail Orbs siphon 18% lifesteal from every target pierced.',
        icon: 'special',
      },
      {
        id: 'cd_q1',
        row: 'skill1',
        aspect: 'cyber',
        archetype: 'Orbital Artillery',
        name: 'Warship Double-Salvo',
        cost: 165,
        maxRank: 1,
        summary: 'Boosts Orbital Smite beam width and obliteration damage.',
        perRankText: '+45 damage · +34 radius',
        capstoneText: 'Calls a 2nd Orbital Aftershock beam 0.65s later for 65% damage.',
        icon: 'burst',
      },
      {
        id: 'cd_q2',
        row: 'skill1',
        aspect: 'primordial',
        archetype: 'Undead Commander',
        name: 'Crater Resurrection',
        cost: 155,
        maxRank: 1,
        summary: 'Orbital Smite stuns survivors longer and drains essence.',
        perRankText: '+0.45s stun · +20% drain',
        capstoneText: 'Orbital Smite raises a Bone-Borg directly at the scorched blast site.',
        icon: 'special',
      },
      {
        id: 'cd_q3',
        row: 'skill1',
        aspect: 'cyber',
        archetype: 'Orbital Artillery',
        name: 'Fast-Lock Uplink',
        cost: 145,
        maxRank: 1,
        summary: 'Calls orbital pillars far more often.',
        perRankText: '−2.1s Orbital cooldown',
        capstoneText: 'Cuts Orbital Smite lock-on delay from 0.85s down to 0.52s.',
        icon: 'cooldown',
      },
      {
        id: 'cd_e1',
        row: 'skill2',
        aspect: 'cyber',
        archetype: 'Undead Commander',
        name: 'Chrome Ossuary',
        cost: 155,
        maxRank: 1,
        summary: 'Summoned Bone-Borgs gain heavy armor and firepower.',
        perRankText: '+105 Borg HP · +9 damage',
        capstoneText: 'Bone-Borgs spawn as Elite Tier V Siege Units with reinforced plating.',
        icon: 'shield',
      },
      {
        id: 'cd_e2',
        row: 'skill2',
        aspect: 'primordial',
        archetype: 'Undead Commander',
        name: 'Phylactery Fortress',
        cost: 145,
        maxRank: 1,
        summary: 'Casting Bone-Borg Guard wraps Caldris in a thick barrier.',
        perRankText: '+75 shield',
        capstoneText: 'Casting Bone-Borg Guard also restores +55 HP to Caldris.',
        icon: 'heal',
      },
      {
        id: 'cd_e3',
        row: 'skill2',
        aspect: 'primordial',
        archetype: 'Undead Commander',
        name: 'Legion of Chrome',
        cost: 160,
        maxRank: 1,
        summary: 'Summons undead waves more frequently.',
        perRankText: '-2.2s Guard CD · +2 Bone-Borgs',
        capstoneText: 'Raises 4 Bone-Borgs per cast to overwhelm towers.',
        icon: 'special',
      },
      {
        id: 'cd_u1',
        row: 'utility',
        aspect: 'primordial',
        archetype: 'Undead Commander',
        name: 'Undying Phylactery',
        cost: 130,
        maxRank: 1,
        summary: 'Hardens phylactery and passive regeneration.',
        perRankText: '+70 max HP · +4.5 HP/s',
        capstoneText: 'Grants +12% flat Necro Armor whenever an allied Bone-Borg is alive.',
        icon: 'shield',
      },
      {
        id: 'cd_u2',
        row: 'utility',
        aspect: 'cyber',
        archetype: 'Orbital Artillery',
        name: 'Anti-Grav Dominion',
        cost: 125,
        maxRank: 1,
        summary: 'Glides swiftly across high cathedral rafters.',
        perRankText: '+16% speed · +11% jump',
        capstoneText: 'Infinite Grave Float — hover indefinitely above teamfights.',
        icon: 'speed',
      },
      {
        id: 'cd_u3',
        row: 'utility',
        aspect: 'cyber',
        archetype: 'Orbital Artillery',
        name: 'Necro-Telemetry',
        cost: 120,
        maxRank: 1,
        summary: 'Extracts steady Relic Essence from the battlefield.',
        perRankText: '+1.5 Relic/sec',
        capstoneText: 'Enemy creep kills trim Orbital Smite cooldown by 0.45s.',
        icon: 'solar',
      },
    ],
  },
  {
    id: 'vespra',
    name: 'Plague-Cantor Vespra',
    codename: 'BLIGHT ALCHEMIST',
    faction: 'Primordial Pact',
    purity: 'hybrid',
    disciplineLabel: 'Human · Two faiths',
    craftSummary: 'Vespra learned the prayers of the sickhouse and the forbidden rites of the marsh. The same censer carries both.',
    role: 'Venom / Control',
    mobilityLabel: 'Double Jump',
    portrait: VESPRA_PORTRAIT,
    accentColor: '#84CC16',
    secondaryColor: '#F59E0B',
    baseHp: 245,
    baseSpeed: 282,
    jumpForce: 562,
    maxJumps: 2,
    canHover: false,
    hoverGravityScale: 1,
    width: 32,
    height: 48,
    primary: {
      name: 'Venom Needle-Dart',
      keyLabel: 'LMB',
      description: 'Fires blessed glass toxin darts that apply stacking Venom DoT (up to 5 stacks over 4s).',
      cooldown: 0.27,
      icon: 'censer',
    },
    skill1: {
      name: 'Miasma Censer',
      keyLabel: 'Q',
      description: 'Lobs a consecrated brass plague flask that shatters into a 4.5s toxic spore cloud, stacking Venom & slowing enemies.',
      cooldown: 7.4,
      icon: 'censer',
    },
    skill2: {
      name: 'Contagion Detonation',
      keyLabel: 'E / SHIFT',
      description: 'Triggers a pandemic pulse that detonates active Venom stacks on nearby enemies for burst damage, spreads stacks, and heals Vespra.',
      cooldown: 9.2,
      icon: 'contagion',
    },
    upgrades: [
      {
        id: 'vp_p1',
        row: 'primary',
        aspect: 'primordial',
        archetype: 'Virulent Toxin',
        name: 'Vitriol Distillate',
        cost: 140,
        maxRank: 1,
        summary: 'Concentrates dart venom for melting sustained DoT.',
        perRankText: '+3 damage · +4.5 Venom DPS/stack',
        capstoneText: 'Venom Needle-Darts apply 2 stacks per direct hit on enemy heroes.',
        icon: 'damage',
      },
      {
        id: 'vp_p2',
        row: 'primary',
        aspect: 'sacred',
        archetype: 'Alchemist Marksman',
        name: 'Twin Brass Syringe',
        cost: 145,
        maxRank: 1,
        summary: 'Accelerates needle reload and dart reach.',
        perRankText: '+22% attack speed · +70 range',
        capstoneText: 'Venom Darts pierce enemy creep waves so entire lanes rot simultaneously.',
        icon: 'speed',
      },
      {
        id: 'vp_p3',
        row: 'primary',
        aspect: 'primordial',
        archetype: 'Blight Control',
        name: 'Corrosive Neurotoxin',
        cost: 150,
        maxRank: 1,
        summary: 'Extends Venom duration and slows poisoned foes.',
        perRankText: '+1.5s Venom · +0.7s slow',
        capstoneText: 'At 5 Venom stacks, darts deal +16 bonus acid burst damage per hit.',
        icon: 'special',
      },
      {
        id: 'vp_q1',
        row: 'skill1',
        aspect: 'primordial',
        archetype: 'Plague Zone',
        name: 'Cathedral Pestilence',
        cost: 155,
        maxRank: 1,
        summary: 'Expands Miasma Censer cloud size and corrosive tick damage.',
        perRankText: '+10 tick dmg · +36 radius',
        capstoneText: 'Miasma Censer lasts +2.0s longer and applies 2 Venom stacks per pulse.',
        icon: 'range',
      },
      {
        id: 'vp_q2',
        row: 'skill1',
        aspect: 'sacred',
        archetype: 'Apothecary Support',
        name: 'Incense of Absolution',
        cost: 145,
        maxRank: 1,
        summary: 'Blessed fumes soothe allied champions inside the cloud.',
        perRankText: '+16 ally HP/pulse',
        capstoneText: 'Miasma cloud also heals Vespra & allies inside it every 0.45s.',
        icon: 'heal',
      },
      {
        id: 'vp_q3',
        row: 'skill1',
        aspect: 'primordial',
        archetype: 'Plague Zone',
        name: 'Volatile Alembic',
        cost: 145,
        maxRank: 1,
        summary: 'Shorter cooldown and immediate shatter impact.',
        perRankText: '-1.5s Censer CD · +30 shatter',
        capstoneText: 'Censer shatter stuns enemies inside the initial blast for 0.55s.',
        icon: 'cooldown',
      },
      {
        id: 'vp_e1',
        row: 'skill2',
        aspect: 'primordial',
        archetype: 'Contagion Burst',
        name: 'Pandemic Rupture',
        cost: 165,
        maxRank: 1,
        summary: 'Amplifies Contagion detonation damage per Venom stack.',
        perRankText: '+14 burst/stack · +45 radius',
        capstoneText: 'Contagion no longer consumes Venom stacks—targets keep rotting after burst!',
        icon: 'burst',
      },
      {
        id: 'vp_e2',
        row: 'skill2',
        aspect: 'sacred',
        archetype: 'Apothecary Support',
        name: 'Sanguine Tincture',
        cost: 150,
        maxRank: 1,
        summary: 'Converts detonated blight into immense healing and ward.',
        perRankText: '+18 heal/stack · +65 shield',
        capstoneText: 'Contagion grants Vespra +65 Sanctuary Shield & heals nearby allies for +45 HP.',
        icon: 'shield',
      },
      {
        id: 'vp_e3',
        row: 'skill2',
        aspect: 'primordial',
        archetype: 'Contagion Burst',
        name: 'Epidemic Cascade',
        cost: 150,
        maxRank: 1,
        summary: 'Detonates blight far more frequently in extended skirmishes.',
        perRankText: '-1.9s Contagion CD',
        capstoneText: 'Infected enemies killed within 3s of Contagion explode for 60 AoE Venom damage.',
        icon: 'cooldown',
      },
      {
        id: 'vp_u1',
        row: 'utility',
        aspect: 'primordial',
        archetype: 'Mobility',
        name: 'Plague-Mask Stride',
        cost: 130,
        maxRank: 1,
        summary: 'Swift footwork to kite brawlers while Venom ticks.',
        perRankText: '+14% speed · +11% jump',
        capstoneText: 'Unlocks a 3rd Agile Air-Jump for effortless kiting across cathedral tiers.',
        icon: 'speed',
      },
      {
        id: 'vp_u2',
        row: 'utility',
        aspect: 'sacred',
        archetype: 'Survivability',
        name: 'Censer-Bearer’s Habit',
        cost: 130,
        maxRank: 1,
        summary: 'Reinforces plague vestments and passive regen.',
        perRankText: '+65 Max HP · +4 HP/s',
        capstoneText: 'Siphons +12% healing from all Venom DoT ticks dealt to enemy heroes.',
        icon: 'heal',
      },
      {
        id: 'vp_u3',
        row: 'utility',
        aspect: 'sacred',
        archetype: 'Relic Alchemy',
        name: 'Alchemical Tithe',
        cost: 120,
        maxRank: 1,
        summary: 'Distills steady Relic Essence from every blight.',
        perRankText: '+1.5 Relic/sec',
        capstoneText: 'Enemy creeps killed by Venom or Miasma award +4 bonus Relic Essence.',
        icon: 'solar',
      },
    ],
  },
  {
    id: 'vale',
    name: 'Solarion Vale',
    codename: 'CHRONO-DUELIST',
    faction: 'Xeno-Tech Legion',
    purity: 'hybrid',
    disciplineLabel: 'Naught · Stolen hours',
    craftSummary: 'The invaders bound a sun priest to their time engine. Vale escaped with three seconds of borrowed time and a spark of the sacred sun.',
    role: 'Burn Marksman / Blink',
    mobilityLabel: 'Double Jump + Blink',
    portrait: VALE_PORTRAIT,
    accentColor: '#F59E0B',
    secondaryColor: '#38BDF8',
    baseHp: 235,
    baseSpeed: 292,
    jumpForce: 568,
    maxJumps: 2,
    canHover: false,
    hoverGravityScale: 1,
    width: 32,
    height: 48,
    primary: {
      name: 'Prism Lance-Shot',
      keyLabel: 'LMB',
      description: 'Fires focused golden-cyan solar bolts that ignite enemies with a 3s Solar Burn DoT.',
      cooldown: 0.25,
      icon: 'flare',
    },
    skill1: {
      name: 'Sundial Flare',
      keyLabel: 'Q',
      description: 'Hurls a spinning solar disc that erupts into a 3.2s scorching ring, burning heroes, creeps, and Reliquary Towers.',
      cooldown: 7.6,
      icon: 'flare',
    },
    skill2: {
      name: 'Chrono-Blink',
      keyLabel: 'E / SHIFT',
      description: 'Blinks instantly toward your cursor, leaving an exploding Solar Afterimage behind while gaining 2.4s Haste & +40% fire rate.',
      cooldown: 8.4,
      icon: 'blink',
    },
    upgrades: [
      {
        id: 'vl_p1',
        row: 'primary',
        aspect: 'sacred',
        archetype: 'Solar Scorch',
        name: 'Helios Lens',
        cost: 140,
        maxRank: 1,
        summary: 'Intensifies bolt impact and Solar Burn DoT damage.',
        perRankText: '+4 bolt · +8 Burn DPS',
        capstoneText: 'Hitting a burning enemy hero deals +14 bonus radiant shatter damage.',
        icon: 'damage',
      },
      {
        id: 'vl_p2',
        row: 'primary',
        aspect: 'cyber',
        archetype: 'Chrono Marksman',
        name: 'Temporal Accelerator',
        cost: 145,
        maxRank: 1,
        summary: 'Accelerates Prism Lance fire rate and velocity.',
        perRankText: '+22% fire rate · +75 range',
        capstoneText: 'Prism Lance bolts pierce through lane creeps and enemy champions.',
        icon: 'speed',
      },
      {
        id: 'vl_p3',
        row: 'primary',
        aspect: 'cyber',
        archetype: 'Chrono Marksman',
        name: 'Refracted Prism',
        cost: 150,
        maxRank: 1,
        summary: 'Extends Solar Burn duration and siphons energy.',
        perRankText: '+1.5s Burn · +14% lifesteal',
        capstoneText: 'Every 3rd shot fires a twin-beam Prism Fork igniting a wide arc.',
        icon: 'special',
      },
      {
        id: 'vl_q1',
        row: 'skill1',
        aspect: 'sacred',
        archetype: 'Solar Scorch',
        name: 'Zenith Conflagration',
        cost: 155,
        maxRank: 1,
        summary: 'Widens Sundial Flare scorch ring and burning DPS.',
        perRankText: '+12 tick dmg · +34 radius',
        capstoneText: 'Sundial Flare burns Reliquary Towers & Cores for +35% siege damage.',
        icon: 'burst',
      },
      {
        id: 'vl_q2',
        row: 'skill1',
        aspect: 'cyber',
        archetype: 'Chrono Control',
        name: 'Gravity Sundial',
        cost: 150,
        maxRank: 1,
        summary: 'Scorching light blinds and slows enemies trapped inside.',
        perRankText: '+1.2s dur · heavy slow',
        capstoneText: 'Initial Sundial eruption stuns caught enemies for 0.6s.',
        icon: 'range',
      },
      {
        id: 'vl_q3',
        row: 'skill1',
        aspect: 'cyber',
        archetype: 'Solar Scorch',
        name: 'Astrolabe Loop',
        cost: 145,
        maxRank: 1,
        summary: 'Cuts Sundial Flare recharge time.',
        perRankText: '-1.6s Flare CD',
        capstoneText: 'Casting Sundial Flare grants Vale +55 Solar Shield immediately.',
        icon: 'cooldown',
      },
      {
        id: 'vl_e1',
        row: 'skill2',
        aspect: 'sacred',
        archetype: 'Chrono Assassin',
        name: 'Supernova Afterimage',
        cost: 160,
        maxRank: 1,
        summary: 'Supercharges the exploding Solar Afterimage left at your origin.',
        perRankText: '+42 blast dmg · +32 radius',
        capstoneText: 'Afterimage explosion stuns nearby enemies for 0.65s and ignites Solar Burn.',
        icon: 'burst',
      },
      {
        id: 'vl_e2',
        row: 'skill2',
        aspect: 'cyber',
        archetype: 'Chrono Marksman',
        name: 'Time-Dilated Surge',
        cost: 150,
        maxRank: 1,
        summary: 'Longer post-blink Chrono Haste and protective barrier.',
        perRankText: '+1.4s Haste · +75 shield',
        capstoneText: 'During Chrono Haste, Prism Lance fire rate jumps by +55%.',
        icon: 'shield',
      },
      {
        id: 'vl_e3',
        row: 'skill2',
        aspect: 'cyber',
        archetype: 'Chrono Assassin',
        name: 'Paradox Reset',
        cost: 155,
        maxRank: 1,
        summary: 'Blinks far more often across platforms.',
        perRankText: '-1.8s Blink CD · +80 range',
        capstoneText: 'Hero kills immediately reset Chrono-Blink and restore +65 HP.',
        icon: 'cooldown',
      },
      {
        id: 'vl_u1',
        row: 'utility',
        aspect: 'cyber',
        archetype: 'Mobility',
        name: 'Gilded Greaves',
        cost: 130,
        maxRank: 1,
        summary: 'Faster strafe speed and agile verticality.',
        perRankText: '+14% speed · +11% jump',
        capstoneText: 'Unlocks a 3rd Radiant Air-Jump for sky-high sniping angles.',
        icon: 'speed',
      },
      {
        id: 'vl_u2',
        row: 'utility',
        aspect: 'sacred',
        archetype: 'Survivability',
        name: 'Solar Mantle',
        cost: 130,
        maxRank: 1,
        summary: 'Hardens gilded armor against dive assassins.',
        perRankText: '+65 max HP',
        capstoneText: 'Permanently grants +10% flat Sacred Armor and +4 HP/s regen.',
        icon: 'shield',
      },
      {
        id: 'vl_u3',
        row: 'utility',
        aspect: 'sacred',
        archetype: 'Siege Marksman',
        name: 'Chronicle of Gold',
        cost: 120,
        maxRank: 1,
        summary: 'Steady Relic income and siege focus.',
        perRankText: '+1.5 Relic/sec',
        capstoneText: 'Deals +22% bonus Primary damage to Reliquary Towers & Ancient Cores.',
        icon: 'solar',
      },
    ],
  },
  ...frontierHeroes,
];

export const HERO_MAP: Record<HeroId, HeroDefinition> = HERO_LIST.reduce(
  (acc, hero) => {
    acc[hero.id] = hero;
    return acc;
  },
  {} as Record<HeroId, HeroDefinition>
);

// Allegiance is separate from origin. The Pact includes unmodified humans and Naughts.
export function origin(id: HeroId): 'human' | 'naught' | 'invader' {
  if (isInvader(id)) return 'invader';
  return HERO_MAP[id].upgrades.some(node => node.aspect === 'cyber') ? 'naught' : 'human';
}

export const TALENT_FORGE_TIERS = [220, 340, 480, 640] as const;
export const OVERCLOCK_FORGE_COST = 800;
const ALL_SKILL_ROWS: SkillRowKey[] = ['primary', 'skill1', 'skill2', 'utility'];

export const ASCENSION_INFUSIONS: AscensionInfusionDef[] = [
  {
    id: 'asc_wrath',
    name: 'Relic Overcharge',
    aspect: 'sacred',
    baseCost: 500,
    costStep: 150,
    perStackText: '+12% attack and ability damage',
    instantBonusText: 'Instant +65 Sanctuary Shield on forge',
    summary: 'Permanently amplifies all weapon and ability damage and wraps you in a fresh battle shield.',
    icon: 'damage',
  },
  {
    id: 'asc_titan',
    name: 'Immortal Vessel',
    aspect: 'primordial',
    baseCost: 500,
    costStep: 150,
    perStackText: '+85 Max HP · +2.5 HP/s Regen',
    instantBonusText: 'Instant +140 HP heal on forge',
    summary: 'Fortifies your vessel with permanent health and regeneration plus an immediate combat heal.',
    icon: 'heal',
  },
  {
    id: 'asc_alacrity',
    name: 'Chrono Reliquary',
    aspect: 'cyber',
    baseCost: 550,
    costStep: 175,
    perStackText: '+8% Attack Speed · -7% Skill CD · +4% Speed',
    instantBonusText: 'Instantly shaves 1.5s off active skill cooldowns',
    summary: 'Accelerates fire rate, cooldown recovery, and movement speed (move speed caps at +24%).',
    icon: 'cooldown',
  },
  {
    id: 'asc_siege',
    name: 'Cathedral Siegebreaker',
    aspect: 'sacred',
    baseCost: 600,
    costStep: 175,
    perStackText: '+18% Tower & Core Damage',
    instantBonusText: 'Deploys 2 Elite Tier-6 Crusaders (Top & Bot)',
    summary: 'Turns excess late-game Relic into relentless lane pressure and structure demolition.',
    icon: 'burst',
  },
];

// Cosmetic naming only. The server always uses the same infusion IDs, costs and bonuses.
const traditionNames = {
  sacred: ['Wrath of Dawn','Vow of Stone','Quickening Hymn','Judgment Bell'],
  primordial: ['Deep Hunger','Undying Flesh','Tide of Time','Grave Quake'],
  cyber: ['Output Surge','Adaptive Plating','Reflex Array','Siege Protocol'],
};

export function infusionsFor(id:HeroId): AscensionInfusionDef[] {
  const native = HERO_MAP[id].upgrades[0].aspect;
  return ASCENSION_INFUSIONS.map((inf,i)=>{
    const aspect = HERO_MAP[id].upgrades.some(node=>node.aspect===inf.aspect) ? inf.aspect : native;
    return {...inf,aspect,name:traditionNames[aspect][i],
      instantBonusText:inf.instantBonusText.replace('Sanctuary Shield','shield').replace('Crusaders','lane units')};
  });
}

export function getForgedRowStatus(
  upgrades: Record<string, number>,
  heroId: HeroId
): {
  forgedRows: Set<SkillRowKey>;
  totalForged: number;
  overclockUnlocked: boolean;
  allTalentsMaxed: boolean;
} {
  const def = HERO_MAP[heroId];
  const forgedRows = new Set<SkillRowKey>();
  let totalForged = 0;
  for (const node of def.upgrades) {
    if ((upgrades[node.id] ?? 0) > 0) {
      forgedRows.add(node.row);
      totalForged += 1;
    }
  }
  return {
    forgedRows,
    totalForged,
    overclockUnlocked: forgedRows.size >= ALL_SKILL_ROWS.length,
    allTalentsMaxed: totalForged >= def.upgrades.length,
  };
}

export function getAscensionTotalStacks(upgrades: Record<string, number>): number {
  let total = 0;
  for (const inf of ASCENSION_INFUSIONS) {
    total += Math.max(0, Math.floor(upgrades[inf.id] ?? 0));
  }
  return total;
}

export function getAscensionCost(
  infusion: AscensionInfusionDef,
  upgrades: Record<string, number>
): number {
  const stacks = Math.max(0, Math.floor(upgrades[infusion.id] ?? 0));
  return infusion.baseCost + stacks * infusion.costStep;
}

export function canForgeAscension(
  upgrades: Record<string, number>,
  heroId: HeroId,
  infusion: AscensionInfusionDef,
  solar: number
): {
  allowed: boolean;
  reason?: 'locked' | 'insufficient_relic';
  cost: number;
  stacks: number;
} {
  const { overclockUnlocked } = getForgedRowStatus(upgrades, heroId);
  const stacks = Math.max(0, Math.floor(upgrades[infusion.id] ?? 0));
  const cost = getAscensionCost(infusion, upgrades);
  if (!overclockUnlocked) {
    return { allowed: false, reason: 'locked', cost, stacks };
  }
  if (solar < cost) {
    return { allowed: false, reason: 'insufficient_relic', cost, stacks };
  }
  return { allowed: true, cost, stacks };
}

export function getTalentForgeCost(
  upgrades: Record<string, number>,
  heroId: HeroId
): number {
  const { totalForged } = getForgedRowStatus(upgrades, heroId);
  if (totalForged < TALENT_FORGE_TIERS.length) {
    return TALENT_FORGE_TIERS[totalForged];
  }
  return OVERCLOCK_FORGE_COST;
}

export function canForgeTalent(
  upgrades: Record<string, number>,
  heroId: HeroId,
  node: UpgradeNode,
  solar: number
): {
  allowed: boolean;
  reason?: 'owned' | 'row_locked' | 'insufficient_relic';
  cost: number;
  isOverclock: boolean;
} {
  const owned = (upgrades[node.id] ?? 0) >= node.maxRank;
  const { forgedRows, overclockUnlocked } = getForgedRowStatus(upgrades, heroId);
  const cost = getTalentForgeCost(upgrades, heroId);
  const isOverclock = overclockUnlocked;

  if (owned) {
    return { allowed: false, reason: 'owned', cost, isOverclock };
  }
  if (!overclockUnlocked && forgedRows.has(node.row)) {
    return { allowed: false, reason: 'row_locked', cost, isOverclock };
  }
  if (solar < cost) {
    return { allowed: false, reason: 'insufficient_relic', cost, isOverclock };
  }
  return { allowed: true, cost, isOverclock };
}

export function computeHeroStats(
  heroId: HeroId,
  ranks: Record<string, number>,
  bonusMaxHp = 0
): ComputedHeroStats {
  const def = HERO_MAP[heroId];
  const r = (id: string) => (ranks[id] ?? 0) > 0 ? 1 : 0;

  // Every single-forge pick immediately activates its Capstone!
  const capstones: Record<string, boolean> = {};
  for (const node of def.upgrades) {
    capstones[node.id] = (ranks[node.id] ?? 0) >= node.maxRank;
  }

  const stats: ComputedHeroStats = {
    maxHp: def.baseHp + bonusMaxHp,
    moveSpeed: def.baseSpeed,
    jumpForce: def.jumpForce,
    primaryDamage: 14,
    primaryCooldown: def.primary.cooldown,
    primaryRange: 420,
    primaryProjectileSpeed: 740,
    primarySplash: 0,
    primaryPierce: false,
    primaryBonusRocket: false,
    primaryHeal: 0,
    primaryHealSolar: 0,
    primaryDotDps: 0,
    primaryDotDuration: 0,
    skill1Damage: 48,
    skill1Cooldown: def.skill1.cooldown,
    skill1Radius: 84,
    skill1Range: 460,
    skill1ExtraCount: 0,
    skill1Stun: 0,
    skill1Slow: 0,
    skill1Heal: 0,
    skill1ShieldAfter: 0,
    skill1Duration: 0,
    skill1DashSpeed: 840,
    skill1PermanentHpGain: 0,
    skill2Damage: 30,
    skill2Cooldown: def.skill2.cooldown,
    skill2Radius: 110,
    skill2Duration: 3.0,
    skill2Armor: 0,
    skill2SelfDamageRatio: 0,
    skill2SpeedMult: 1,
    skill2ExplodeOnEnd: false,
    skill2SummonHp: 170,
    skill2Knockback: 380,
    skill2HealAlly: 0,
    passiveSolarPerSec: 2.0,
    hpRegenPerSec: 1.8,
    lifestealRatio: 0,
    extraJumps: 0,
    infiniteHover: false,
    flatArmor: 0,
    towerDamageMult: 1,
    capstones,
  };

  if (heroId === 'marrow') {
    stats.primaryDamage = 26 + r('mh_p1') * 11;
    stats.primaryCooldown = def.primary.cooldown / (1 + r('mh_p3') * 0.25);
    stats.primaryRange = 222;
    stats.primaryProjectileSpeed = 710;
    stats.primaryPierce = true;
    stats.lifestealRatio = 0.08 + r('mh_p2') * 0.22;

    stats.skill1Damage = 68 + r('mh_q2') * 36;
    stats.skill1Range = 680 + r('mh_q1') * 180;
    stats.skill1Stun = 0.72 + r('mh_q2') * 0.35;
    stats.skill1Cooldown = Math.max(3.6, def.skill1.cooldown - r('mh_q3') * 1.8);

    stats.skill2Damage = 24 + r('mh_e1') * 12;
    stats.skill2Radius = 118 + r('mh_e1') * 36;
    stats.skill2Duration = 4.2 + r('mh_e2') * 1.5;
    stats.skill2Armor = 0.26 + r('mh_e2') * 0.2;
    stats.skill2SpeedMult = capstones['mh_e2'] ? 1.26 : 1;
    stats.skill2ExplodeOnEnd = Boolean(capstones['mh_e3']);
    stats.skill2Cooldown = Math.max(5.5, def.skill2.cooldown - r('mh_e3') * 2.1);

    stats.maxHp += r('mh_u1') * 85;
    stats.moveSpeed *= 1 + r('mh_u2') * 0.16;
    stats.jumpForce *= 1 + r('mh_u2') * 0.11;
    stats.extraJumps = capstones['mh_u2'] ? 1 : 0;
    stats.passiveSolarPerSec += r('mh_u3') * 1.5;
    stats.hpRegenPerSec += r('mh_u3') * 4.0;
  } else if (heroId === 'seraph') {
    stats.primaryDamage = 15 + r('sr_p1') * 6;
    stats.primaryCooldown = def.primary.cooldown / (1 + r('sr_p2') * 0.2);
    stats.primaryHeal = capstones['sr_p2'] ? 28 : 0;
    stats.primaryRange = 450 + r('sr_p3') * 95;
    stats.primaryProjectileSpeed = 840 + r('sr_p3') * 110;
    stats.primaryPierce = Boolean(capstones['sr_p3']);

    stats.skill1Damage = 62 + r('sr_q1') * 28;
    stats.skill1Radius = 78 + r('sr_q3') * 34;
    stats.skill1ExtraCount = capstones['sr_q1'] ? 1 : 0;
    stats.skill1Stun = 0.35 + (capstones['sr_q3'] ? 0.65 : 0);
    stats.skill1Cooldown = Math.max(3.5, def.skill1.cooldown - r('sr_q2') * 1.6);
    stats.skill1Heal = capstones['sr_q2'] ? 80 : 0;

    stats.skill2Damage = 48 + r('sr_e2') * 38 + (capstones['sr_e2'] ? 75 : 0);
    stats.skill2Radius = 148 + r('sr_e2') * 36;
    stats.skill2SummonHp = 88 + r('sr_e1') * 55;
    stats.skill2HealAlly = 66 + r('sr_e1') * 42;
    stats.skill2Knockback = 430 + r('sr_e2') * 75;
    stats.skill2Cooldown = Math.max(5.2, def.skill2.cooldown - r('sr_e3') * 2.2);

    stats.moveSpeed *= 1 + r('sr_u1') * 0.15;
    stats.jumpForce *= 1 + r('sr_u1') * 0.11;
    stats.infiniteHover = Boolean(capstones['sr_u1']);
    stats.maxHp += r('sr_u2') * 68;
    stats.hpRegenPerSec += r('sr_u2') * 4.5;
    stats.passiveSolarPerSec += r('sr_u3') * 1.5;
  } else if (heroId === 'korak') {
    stats.primaryDamage = 13 + r('kr_p2') * 9;
    stats.primaryHeal = 21 + r('kr_p1') * 11;
    stats.primaryHealSolar = r('kr_p3') * 5;
    stats.primaryCooldown = def.primary.cooldown;
    stats.primaryRange = 410 + (capstones['kr_p2'] ? 100 : 0);
    stats.primaryProjectileSpeed = 680;

    stats.skill1Heal = 22 + r('kr_q1') * 11;
    stats.skill1Radius = 158 + r('kr_q1') * 42;
    stats.skill1Damage = r('kr_q2') * 24;
    stats.skill1Slow = 0.7 + r('kr_q2') * 0.8;
    stats.skill1Duration = 7.5 + r('kr_q3') * 3.5;
    stats.skill1Cooldown = Math.max(6.0, def.skill1.cooldown - r('kr_q3') * 2.2);

    stats.skill2Damage = 24 + r('kr_e1') * 18;
    stats.skill2SummonHp = r('kr_e2') * 55;
    stats.skill2Cooldown = Math.max(2.6, def.skill2.cooldown - r('kr_e3') * 1.4);

    stats.maxHp += r('kr_u1') * 68;
    stats.hpRegenPerSec += r('kr_u1') * 5.0;
    stats.moveSpeed *= 1 + r('kr_u2') * 0.16;
    stats.jumpForce *= 1 + r('kr_u2') * 0.11;
    stats.infiniteHover = Boolean(capstones['kr_u2']);
    stats.passiveSolarPerSec += r('kr_u3') * 1.5;
  } else if (heroId === 'vorg') {
    stats.primaryDamage = 11 + r('vg_p1') * 5;
    stats.primaryCooldown = def.primary.cooldown / (1 + r('vg_p2') * 0.26);
    stats.primaryRange = 370;
    stats.primaryProjectileSpeed = 790;
    stats.lifestealRatio = r('vg_p3') * 0.22;

    stats.skill1Damage = 48 + r('vg_q1') * 36;
    stats.skill1Stun = 0.42 + r('vg_q2') * 0.36;
    stats.skill1ShieldAfter = r('vg_q2') * 68;
    stats.skill1DashSpeed = 870;
    stats.skill1Cooldown = Math.max(2.8, def.skill1.cooldown - r('vg_q3') * 1.6);

    stats.skill2Damage = 26 + r('vg_e1') * 15;
    stats.skill2Radius = 88 + r('vg_e1') * 32;
    stats.skill2Duration = 2.3 + r('vg_e2') * 0.8;
    stats.skill2SpeedMult = 1.16 + r('vg_e2') * 0.24;
    stats.skill2Armor = 0.14 + r('vg_e3') * 0.26;

    stats.moveSpeed *= 1 + r('vg_u1') * 0.15;
    stats.jumpForce *= 1 + r('vg_u1') * 0.11;
    stats.extraJumps = capstones['vg_u1'] ? 1 : 0;
    stats.maxHp += r('vg_u2') * 65;
    stats.passiveSolarPerSec += r('vg_u3') * 1.5;
  } else if (heroId === 'bastion') {
    stats.primaryDamage = 24 + r('bs_p1') * 10;
    stats.primarySplash = 58 + r('bs_p1') * 24;
    stats.primaryCooldown = def.primary.cooldown / (1 + r('bs_p2') * 0.25);
    stats.primaryRange = 460;
    stats.primaryProjectileSpeed = 590;
    stats.skill1Slow = r('bs_p3') * 1.1;
    stats.towerDamageMult = capstones['bs_p2'] ? 1.3 : 1;

    stats.skill1Damage = 56 + r('bs_q2') * 34;
    stats.skill1Heal = 44 + r('bs_q2') * 42;
    stats.skill1Radius = 132 + (capstones['bs_q3'] ? 55 : 0);
    stats.skill1PermanentHpGain = r('bs_q1') * 22;
    stats.skill1Cooldown = Math.max(4.0, def.skill1.cooldown - r('bs_q3') * 2.0);

    stats.skill2Damage = 96 + r('bs_e1') * 60;
    stats.skill2Radius = 168 + r('bs_e1') * 44;
    stats.skill2Duration = capstones['bs_e3'] ? 2.1 : 2.75;
    stats.skill2Armor = 0.4 + r('bs_e2') * 0.24;
    stats.skill2SpeedMult = 1.0 + r('bs_e3') * 0.32;

    stats.maxHp += r('bs_u1') * 100;
    stats.flatArmor = capstones['bs_u1'] ? 0.12 : 0;
    stats.moveSpeed *= 1 + r('bs_u2') * 0.15;
    stats.jumpForce *= 1 + r('bs_u2') * 0.11;
    stats.extraJumps = capstones['bs_u2'] ? 1 : 0;
    stats.hpRegenPerSec += r('bs_u3') * 5.5;
    stats.passiveSolarPerSec += r('bs_u3') * 1.5;
  } else if (heroId === 'vexia') {
    stats.primaryDamage = 14 + r('vx_p1') * 6;
    stats.primaryCooldown = def.primary.cooldown / (1 + r('vx_p2') * 0.25);
    stats.primaryRange = 460 + r('vx_p3') * 85;
    stats.primaryProjectileSpeed = 860;
    stats.primaryPierce = Boolean(capstones['vx_p1']);
    stats.primaryBonusRocket = Boolean(capstones['vx_p3']);
    stats.towerDamageMult = capstones['vx_u3'] ? 1.22 : 1;

    stats.skill1Damage = 46 + r('vx_q1') * 18 + r('vx_q2') * 18;
    stats.skill1Radius = 84 + r('vx_q2') * 32;
    stats.skill1ExtraCount = capstones['vx_q1'] ? 2 : 0;
    stats.skill1Stun = capstones['vx_q2'] ? 0.45 : 0;
    stats.skill1Cooldown = Math.max(3.6, def.skill1.cooldown - r('vx_q3') * 1.7);

    stats.skill2SummonHp = 190 + r('vx_e1') * 120;
    stats.skill2Damage = 36 + r('vx_e1') * 22;
    stats.skill2Knockback = 470 + r('vx_e2') * 140;
    stats.skill2ExplodeOnEnd = Boolean(capstones['vx_e2']);
    stats.skill2Cooldown = Math.max(6.0, def.skill2.cooldown - r('vx_e3') * 2.6);

    stats.moveSpeed *= 1 + r('vx_u1') * 0.15;
    stats.jumpForce *= 1 + r('vx_u1') * 0.11;
    stats.extraJumps = capstones['vx_u1'] ? 1 : 0;
    stats.maxHp += r('vx_u2') * 65;
    stats.passiveSolarPerSec += r('vx_u3') * 1.5;
  } else if (heroId === 'xylar') {
    stats.primaryDamage = 10 + r('xy_p1') * 5;
    stats.primaryCooldown = def.primary.cooldown / (1 + r('xy_p2') * 0.26);
    stats.primaryRange = 380;
    stats.primaryProjectileSpeed = 920;
    stats.primaryPierce = Boolean(capstones['xy_p2']);
    stats.lifestealRatio = r('xy_p3') * 0.22;

    stats.skill1Damage = 22 + r('xy_q1') * 15;
    stats.skill1Radius = 145 + r('xy_q1') * 40;
    stats.skill1Duration = 2.6 + r('xy_q2') * 1.2;
    stats.skill1Slow = 0.8 + r('xy_q2') * 0.85;
    stats.skill1Cooldown = Math.max(4.5, def.skill1.cooldown - r('xy_q3') * 2.0);

    stats.skill2Damage = 55 + r('xy_e1') * 50;
    stats.skill2Duration = 3.6 + r('xy_e2') * 1.4;
    stats.skill2SummonHp = r('xy_e2') * 68;
    stats.skill2SpeedMult = 1.32;
    stats.skill2Cooldown = Math.max(5.0, def.skill2.cooldown - r('xy_e3') * 2.2);

    stats.moveSpeed *= 1 + r('xy_u1') * 0.16;
    stats.jumpForce *= 1 + r('xy_u1') * 0.11;
    stats.extraJumps = capstones['xy_u1'] ? 1 : 0;
    stats.maxHp += r('xy_u2') * 65;
    stats.flatArmor = capstones['xy_u2'] ? 0.1 : 0;
    stats.passiveSolarPerSec += r('xy_u3') * 1.5;
  } else if (heroId === 'caldris') {
    stats.primaryDamage = 20 + r('cd_p1') * 9;
    stats.primaryCooldown = def.primary.cooldown / (1 + r('cd_p2') * 0.25);
    stats.primaryRange = 490 + r('cd_p2') * 115;
    stats.primaryProjectileSpeed = 540;
    stats.primaryPierce = true;
    stats.skill1Slow = r('cd_p3') * 1.15;
    stats.lifestealRatio = (capstones['cd_p3'] ? 0.18 : 0) + r('cd_q2') * 0.2;

    stats.skill1Damage = 82 + r('cd_q1') * 45;
    stats.skill1Radius = 115 + r('cd_q1') * 34;
    stats.skill1Stun = 0.65 + r('cd_q2') * 0.45;
    stats.skill1Cooldown = Math.max(4.5, def.skill1.cooldown - r('cd_q3') * 2.1);

    stats.skill2SummonHp = 155 + r('cd_e1') * 105;
    stats.skill2Damage = 13 + r('cd_e1') * 9;
    stats.skill2HealAlly = 85 + r('cd_e2') * 75;
    stats.skill1ExtraCount = r('cd_e3') > 0 ? 2 : 0; // 2 -> 4 Bone-Borgs immediately!
    stats.skill2Cooldown = Math.max(8.5, def.skill2.cooldown - r('cd_e3') * 2.2);

    stats.maxHp += r('cd_u1') * 70;
    stats.hpRegenPerSec += r('cd_u1') * 4.5;
    stats.moveSpeed *= 1 + r('cd_u2') * 0.16;
    stats.jumpForce *= 1 + r('cd_u2') * 0.11;
    stats.infiniteHover = Boolean(capstones['cd_u2']);
    stats.passiveSolarPerSec += r('cd_u3') * 1.5;
  } else if (heroId === 'vespra') {
    stats.primaryDamage = 10 + r('vp_p1') * 3;
    stats.primaryDotDps = 7.5 + r('vp_p1') * 4.5; // per stack (max 5 stacks!)
    stats.primaryDotDuration = 4.0 + r('vp_p3') * 1.5;
    stats.primaryCooldown = def.primary.cooldown / (1 + r('vp_p2') * 0.22);
    stats.primaryRange = 460 + r('vp_p2') * 70;
    stats.primaryProjectileSpeed = 860;
    stats.primaryPierce = Boolean(capstones['vp_p2']);
    stats.skill1Slow = 0.65 + r('vp_p3') * 0.7;

    stats.skill1Damage = 15 + r('vp_q1') * 10; // per 0.45s miasma cloud pulse
    stats.skill1Radius = 128 + r('vp_q1') * 36;
    stats.skill1Duration = 4.5 + (capstones['vp_q1'] ? 2.0 : 0);
    stats.skill1Heal = r('vp_q2') * 16;
    stats.skill1Stun = capstones['vp_q3'] ? 0.55 : 0;
    stats.skill1Cooldown = Math.max(4.0, def.skill1.cooldown - r('vp_q3') * 1.5);

    stats.skill2Damage = 26 + r('vp_e1') * 14; // burst damage PER Venom stack!
    stats.skill2Radius = 285 + r('vp_e1') * 45;
    stats.skill2HealAlly = 18 + r('vp_e2') * 18; // self heal per stack detonated
    stats.skill2SummonHp = r('vp_e2') * 65; // shield granted on cast
    stats.skill2Cooldown = Math.max(4.8, def.skill2.cooldown - r('vp_e3') * 1.9);

    stats.moveSpeed *= 1 + r('vp_u1') * 0.14;
    stats.jumpForce *= 1 + r('vp_u1') * 0.11;
    stats.extraJumps = capstones['vp_u1'] ? 1 : 0;
    stats.maxHp += r('vp_u2') * 65;
    stats.hpRegenPerSec += r('vp_u2') * 4.0;
    stats.passiveSolarPerSec += r('vp_u3') * 1.5;
  } else if (heroId === 'vale') {
    stats.primaryDamage = 13 + r('vl_p1') * 4;
    stats.primaryDotDps = 11 + r('vl_p1') * 8; // Solar Burn DPS
    stats.primaryDotDuration = 3.0 + r('vl_p3') * 1.5;
    stats.primaryCooldown = def.primary.cooldown / (1 + r('vl_p2') * 0.22);
    stats.primaryRange = 475 + r('vl_p2') * 75;
    stats.primaryProjectileSpeed = 930;
    stats.primaryPierce = Boolean(capstones['vl_p2']);
    stats.lifestealRatio = r('vl_p3') * 0.14;
    stats.towerDamageMult = capstones['vl_u3'] ? 1.22 : 1;

    stats.skill1Damage = 20 + r('vl_q1') * 12; // per 0.42s flare pulse
    stats.skill1Radius = 118 + r('vl_q1') * 34;
    stats.skill1Duration = 3.2 + r('vl_q2') * 1.2;
    stats.skill1Slow = 0.4 + r('vl_q2') * 0.85;
    stats.skill1Stun = capstones['vl_q2'] ? 0.6 : 0;
    stats.skill1ShieldAfter = capstones['vl_q3'] ? 55 : 0;
    stats.skill1Cooldown = Math.max(4.2, def.skill1.cooldown - r('vl_q3') * 1.6);

    stats.skill2Damage = 58 + r('vl_e1') * 42; // Solar Afterimage explosion
    stats.skill2Radius = 116 + r('vl_e1') * 32;
    stats.skill2Duration = 2.4 + r('vl_e2') * 1.4; // Chrono Haste duration
    stats.skill2SummonHp = 45 + r('vl_e2') * 75; // Blink shield
    stats.skill2SpeedMult = 1.28;
    stats.skill2Cooldown = Math.max(4.4, def.skill2.cooldown - r('vl_e3') * 1.8);

    stats.moveSpeed *= 1 + r('vl_u1') * 0.14;
    stats.jumpForce *= 1 + r('vl_u1') * 0.11;
    stats.extraJumps = capstones['vl_u1'] ? 1 : 0;
    stats.maxHp += r('vl_u2') * 65;
    stats.flatArmor = capstones['vl_u2'] ? 0.1 : 0;
    stats.hpRegenPerSec += r('vl_u2') * 4.0;
    stats.passiveSolarPerSec += r('vl_u3') * 1.5;
  }

  if (isFrontier(heroId)) frontierStats(heroId, stats);

  // Endless Late-Game Ascension Infusion Scaling (Maxed-Gold Relic Sinks)
  const wrathStacks = Math.max(0, Math.floor(ranks['asc_wrath'] ?? 0));
  const titanStacks = Math.max(0, Math.floor(ranks['asc_titan'] ?? 0));
  const alacrityStacks = Math.max(0, Math.floor(ranks['asc_alacrity'] ?? 0));
  const siegeStacks = Math.max(0, Math.floor(ranks['asc_siege'] ?? 0));

  if (wrathStacks > 0) {
    const dmgMult = 1 + wrathStacks * 0.12;
    stats.primaryDamage *= dmgMult;
    stats.primaryDotDps *= dmgMult;
    stats.skill1Damage *= dmgMult;
    stats.skill2Damage *= dmgMult;
  }
  if (titanStacks > 0) {
    stats.maxHp += titanStacks * 85;
    stats.hpRegenPerSec += titanStacks * 2.5;
  }
  if (alacrityStacks > 0) {
    stats.primaryCooldown = Math.max(0.085, stats.primaryCooldown / (1 + alacrityStacks * 0.08));
    stats.skill1Cooldown = Math.max(1.8, stats.skill1Cooldown * Math.pow(0.93, alacrityStacks));
    stats.skill2Cooldown = Math.max(2.4, stats.skill2Cooldown * Math.pow(0.93, alacrityStacks));
    stats.moveSpeed *= 1 + Math.min(0.24, alacrityStacks * 0.04);
  }
  if (siegeStacks > 0) {
    stats.towerDamageMult += siegeStacks * 0.18;
  }

  return stats;
}
