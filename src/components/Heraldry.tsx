import type { CSSProperties } from 'react';
import { emblems } from '../game/castArt';
import type { HeroId } from '../game/types';

// Lighter than the combat palette so fine engraving stays legible on dark panels.
// Each path describes the left half of the decoration around a champion's seal.
const heraldry: Record<HeroId, [string, string]> = {
  ysra: ['#afe8ff', 'M-17 0H-53M-30 -9L-39 0L-30 9M-39 -6L-45 0L-39 6'],
  ferren: ['#ffae64', 'M-18 0Q-26 15 -52 -7L-30 0L-37 -10Z'],
  neris: ['#e4b3f9', 'M-17 0Q-24 14 -35 0T-56 0M-17 6Q-24 20 -35 6T-56 6'],
  oren: ['#ff8077', 'M-18 5H-27V-4H-38V5H-52V-6L-44 0'],
  vhor: ['#C583FF', 'M-18 0H-46M-34 -8A8 8 0 1 0 -34 8A8 8 0 1 0 -34 -8'],
  silex: ['#48F4DE', 'M-18 0L-32 -7L-48 0L-32 7ZM-40 0H-56'],
  mote: ['#FFB532', 'M-18 0H-30L-36 -7H-44L-50 0L-44 7H-36L-30 0'],
  rasp: ['#FF4564', 'M-18 0L-52 -9L-39 0L-49 6Z'],
  keth: ['#d4f179', 'M-18 0L-45 -6L-39 0L-45 6ZM-49 -6L-54 0L-49 6'],

  marrow: [
    '#82d68b',
    'M-18 0h-8m-6 0h-9m-6 0h-9M-26 -4h-6a4 4 0 0 0 0 8h6a4 4 0 0 0 0-8ZM-41 -4h-6a4 4 0 0 0 0 8h6a4 4 0 0 0 0-8Z',
  ],
  seraph: ['#9ae4f7', 'M-17 -3Q-37 -3 -56 -14Q-46 0 -20 1M-42 -1Q-35 7 -20 5M-32 6L-23 10L-17 8'],
  korak: ['#6fe4ba', 'M-17 6Q-39 4 -45 -11Q-46 -1 -34 4L-38 10L-27 6M-24 4L-28 -6L-21 -3'],
  vorg: ['#ce9ef6', 'M-18 4L-38 10L-30 1L-56 -4L-23 -5L-29 3Z'],
  bastion: ['#e7bc6e', 'M-18 -7H-43V1L-32 9L-20 3M-23 -2H-38L-32 4ZM-47 -7H-53V-1L-47 4Z'],
  vexia: ['#fa9996', 'M-18 0H-54L-42 -5V5L-54 0M-36 -6L-23 7M-36 6L-23 -7'],
  xylar: ['#a6b1ff', 'M-17 -2Q-34 -16 -56 0Q-34 16 -17 2M-32 0L-37 4L-42 0L-37 -4Z'],
  caldris: ['#71e1ce', 'M-17 4L-39 7L-52 -6L-36 1L-32 -9L-26 0L-19 -4Z'],
  vespra: ['#c2de75', 'M-18 0Q-42 13 -54 -4Q-33 -6 -25 2M-35 5Q-31 -13 -20 -9Q-21 -1 -35 5'],
  vale: ['#ffd592', 'M-18 0H-54M-23 -8L-39 8H-23L-39 -8ZM-46 -4V4M-51 -2V2'],
};

export function heroTheme(id: HeroId) {
  return { '--enamel': heraldry[id][0] } as CSSProperties;
}

export function Crest({ id }: { id: HeroId }) {
  return (
    <svg
      className="champion-crest"
      viewBox="-60 -20 120 40"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    >
      <path d={heraldry[id][1]} />
      <path d={heraldry[id][1]} transform="scale(-1 1)" />
      <path d="M0 -19L18 0L0 19L-18 0Z" fill="#101317" stroke="#bc9960" />
      <path d={emblems[id]} strokeWidth="2.2" transform="scale(.85)" />
    </svg>
  );
}
