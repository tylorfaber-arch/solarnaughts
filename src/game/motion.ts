import { isInvader } from './types.ts';
import type { HeroId } from './types';

// Paths are traced on each trimmed drawing in a common 240 × 240 coordinate space.
// The moving hand, sleeve and its prop must stay together even below the waist.
interface Motion {
  pivot: [number, number];
  mask: string;
  // Bounds of the fabric/armour behind the sleeve. Never extend it into empty sky.
  lining: string;
  breath: number;
  stride: number;
  pitch: number;
  strike: number;
  lift: number;
}
export const motion: Record<HeroId, Motion> = {
  marrow: {
    pivot: [73, 102],
    mask: 'M28 105L72 100L89 122L94 144L196 166L196 201L183 207L96 177L82 162L25 148Z',
    lining: 'M61 92L153 90L167 195L141 196L110 164L64 180Z',
    breath: 2.1,
    stride: 0.86,
    pitch: 0.36,
    strike: -0.55,
    lift: -0.46,
  },
  seraph: {
    pivot: [103, 110],
    mask: 'M20 186L91 134L80 116L101 103L110 126L153 98L160 90L168 92L200 62L240 35L240 62L173 104L160 124L144 128L148 111L111 139L102 157L91 156L30 200Z',
    lining: 'M95 92L148 88L154 165L91 169Z',
    breath: 2.8,
    stride: 1.14,
    pitch: 0.55,
    strike: 0.29,
    lift: -0.46,
  },
  korak: {
    pivot: [151, 99],
    mask: 'M144 75L174 77L178 0H240V216H149L171 122L151 130Z',
    lining: 'M114 69L154 75L166 141H121Z',
    breath: 2.25,
    stride: 0.8,
    pitch: 0.18,
    strike: 0.32,
    lift: -0.25,
  },
  vorg: {
    pivot: [153, 58],
    mask: 'M148 56L184 45L240 25V122H170L145 114L140 94L162 88L172 99L184 91L156 80Z',
    lining: 'M114 51L164 52L164 78L144 88L144 121H120Z',
    breath: 3.4,
    stride: 1.15,
    pitch: 0.58,
    strike: -0.31,
    lift: -0.72,
  },
  bastion: {
    pivot: [142, 106],
    mask: 'M122 124L144 116L145 91L160 72H240V166H140Z',
    lining: 'M107 76H147L157 155L123 175Z',
    breath: 1.82,
    stride: 0.74,
    pitch: 0.44,
    strike: -0.3,
    lift: -0.64,
  },
  vexia: {
    pivot: [50, 81],
    mask: 'M0 69L42 60L76 64L95 72L180 40H240V101L155 94L124 107L98 97L66 83L0 100Z',
    lining: 'M32 64L92 58L107 86L87 120H39Z',
    breath: 2.6,
    stride: 1.06,
    pitch: 0.69,
    strike: -0.11,
    lift: 0.29,
  },
  xylar: {
    pivot: [75, 94],
    mask: 'M0 107L69 72L100 90L64 133L144 180L133 196L40 157L0 145Z',
    lining: 'M65 79L103 96L89 143L58 157Z',
    breath: 4.5,
    stride: 1.32,
    pitch: 0.24,
    strike: -0.82,
    lift: -0.45,
  },
  caldris: {
    pivot: [150, 78],
    mask: 'M143 72L164 69L186 10H240V138L169 131L144 107Z',
    lining: 'M115 62H155L164 111H124Z',
    breath: 1.85,
    stride: 0.73,
    pitch: 0.45,
    strike: -0.46,
    lift: -0.72,
  },
  vespra: {
    pivot: [61, 96],
    mask: 'M41 91L67 76L92 99L132 117L145 104L167 118L170 60H240V175L166 177L135 142L83 116L61 112L42 126Z',
    lining: 'M56 72L119 77L159 137L146 166L104 132L64 128Z',
    breath: 3.25,
    stride: 0.99,
    pitch: 0.46,
    strike: -0.18,
    lift: 0.14,
  },
  vale: {
    pivot: [82, 94],
    mask: 'M50 96L72 85L120 86L137 99L240 86V130L153 127L131 120L115 126L100 115L60 114Z',
    lining: 'M65 64H117L146 131L71 141Z',
    breath: 2.5,
    stride: 1.12,
    pitch: 0.62,
    strike: -0.16,
    lift: -0.57,
  },
  ysra: {
    pivot: [163, 55],
    mask: 'M147 41L182 28L189 0H240V129H171L147 87Z',
    lining: 'M114 40L164 40L154 100H123Z',
    breath: 2.05,
    stride: 0.9,
    pitch: 0.52,
    strike: -0.36,
    lift: -0.66,
  },
  ferren: {
    pivot: [152, 53],
    mask: 'M143 34L167 27L170 0H240V110H157L142 83Z',
    lining: 'M119 38L152 36L153 92H123Z',
    breath: 2.3,
    stride: 0.83,
    pitch: 0.47,
    strike: 0.36,
    lift: -0.58,
  },
  neris: {
    pivot: [155, 56],
    mask: 'M146 51L166 36L209 20H240V134H165L147 109L155 74Z',
    lining: 'M130 47L160 48L155 105H131Z',
    breath: 2.4,
    stride: 0.96,
    pitch: 0.53,
    strike: 0.35,
    lift: -0.51,
  },
  oren: {
    pivot: [158, 65],
    mask: 'M144 55L160 37L182 30L194 0H240V106H168L147 92Z',
    lining: 'M114 48L157 42L158 97H126Z',
    breath: 2.2,
    stride: 0.9,
    pitch: 0.43,
    strike: 0.42,
    lift: -0.38,
  },
  vhor: {
    pivot: [137, 70],
    mask: 'M56 0H204V78L147 100L78 70Z',
    lining: 'M81 46H184V115H81Z',
    breath: 1.7,
    stride: 0.74,
    pitch: 0.18,
    strike: -0.21,
    lift: 0.36,
  },
  silex: {
    pivot: [174, 52],
    mask: 'M154 0H240V110L184 86L165 54Z',
    lining: 'M141 16H183V85H141Z',
    breath: 4.7,
    stride: 1.4,
    pitch: 0.39,
    strike: 0.27,
    lift: -0.4,
  },
  mote: {
    pivot: [173, 79],
    mask: 'M138 51L187 45L204 91L169 113L142 106Z',
    lining: 'M130 36H214V116H130Z',
    breath: 3.2,
    stride: 0.5,
    pitch: 0.12,
    strike: -0.13,
    lift: 0.2,
  },
  rasp: {
    pivot: [134, 60],
    mask: 'M0 0H148L131 61L53 148L0 216Z',
    lining: 'M62 37H151V86H82Z',
    breath: 3.8,
    stride: 1.15,
    pitch: 0.1,
    strike: 0.43,
    lift: 0.86,
  },
  keth: {
    pivot: [124, 63],
    mask: 'M121 52L154 58L177 31L216 29L240 60V132L170 115L143 86L119 72Z',
    lining: 'M109 47L133 55L131 78H101Z',
    breath: 4.1,
    stride: 1.3,
    pitch: 0.51,
    strike: -0.49,
    lift: -0.72,
  },
};

export function armPose(
  id: HeroId,
  time: number,
  aim: number,
  run: number,
  attack: number,
  cast: number,
  slot: 1 | 2,
  direction: number
) {
  const m = motion[id];
  const mechanical = isInvader(id);
  const idle = Math.sin(time * m.breath - 0.7);
  const recoil = (1 - attack) ** 2;
  const release = (1 - cast) ** 2;
  const arc = id === 'marrow' || id === 'xylar';
  const swing = arc ? direction * Math.sin((attack * 2.3 - 0.35) * Math.PI) * (1 - attack) ** 2 : recoil;
  const reach = arc || id === 'oren' || id === 'ysra' || id === 'neris' || id === 'vorg';
  return {
    angle:
      m.pitch * Math.sin(aim) +
      (mechanical ? 0.014 : 0.047) * idle +
      run * 0.084 +
      m.strike * swing +
      (slot === 1 ? m.strike : m.lift) * release,
    x: (reach ? 6 : -4) * recoil + (slot === 1 ? 5 : 0) * release,
    y: idle * (mechanical ? 0.2 : 0.65) - (slot === 2 ? 4 : 1) * release,
  };
}

// Local attachment point for the flash. This follows the sleeve through its entire arc.
export const focus: Record<HeroId, [number, number]> = {
  marrow: [185, 177],
  seraph: [231, 53],
  korak: [212, 33],
  vorg: [216, 57],
  bastion: [232, 119],
  vexia: [231, 69],
  xylar: [128, 171],
  caldris: [218, 49],
  vespra: [211, 118],
  vale: [230, 115],
  vhor: [139, 46],
  silex: [233, 86],
  mote: [173, 83],
  rasp: [138, 43],
  ysra: [224, 40],
  ferren: [224, 36],
  neris: [221, 42],
  oren: [220, 44],
  keth: [234, 101],
};
