import {isInvader} from './types.ts';
import type { HeroId } from './types';

// Draw in local coordinates. Q opens along the aim axis, E rises from the floor.
export const emblems: Record<HeroId, string> = {
  ysra: 'M0 -12V12M-10 -6L10 6M-10 6L10 -6M-4 -8L0 -5L4 -8M-4 8L0 5L4 8',
  ferren: 'M0 -12Q13 2 4 9L0 5L-4 9Q-12 3 -6 -5L-3 0Z',
  neris: 'M0 -10V10M-9 -5Q-9 5 0 5Q9 5 9 -5M-4 -6L0 -10L4 -6',
  oren: 'M-10 -6L0 -10L10 -6V6L0 10L-10 6ZM-5 0H5M0 -5V5',
  vhor: 'M-10 0A10 10 0 1 1 10 0A10 10 0 1 1 -10 0M-13 5L13 -5',
  silex: 'M-9 0L0 -12L9 0L0 12ZM0 -12V12',
  mote: 'M0 -11L10 -5V5L0 11L-10 5V-5ZM-4 0H4',
  rasp: 'M-11 -10L9 -4L-4 0L7 3L-5 11Z',
  keth: 'M-10 -7L0 10L10 -7ZM-3 -2H3',

  marrow: 'M0 -12V7Q-10 12 -10 1L-6 4M0 7Q10 12 10 1L6 4M-5 -6H5',
  seraph: 'M0 11V-10M-10 -4H10M-8 0L0 8L8 0',
  korak: 'M-9 -6L0 -11L9 -6V2L4 5V10H-4V5L-9 2ZM-6 -3L-3 0M6 -3L3 0',
  vorg: 'M4 -12L-8 2H0L-4 12L8 -2H0Z',
  bastion: 'M0 -10L9 -6V2L0 11L-9 2V-6ZM0 -6V6',
  vexia: 'M-10 -8L8 10M-8 10L10 -8M-10 4L-4 10M4 10L10 4',
  xylar: 'M-11 0Q0 -15 11 0Q0 15 -11 0ZM0 -4L3 0L0 4L-3 0Z',
  caldris: 'M-10 -5L0 10L10 -5L0 0ZM0 -12V-4',
  vespra: 'M0 -11Q-16 8 0 10Q16 8 0 -11ZM-4 2L0 6L4 2',
  vale: 'M-8 -10H8L-8 10H8ZM-4 7H4',
};
const styles = {
  ysra: 'rift',
  ferren: 'wing',
  neris: 'orbit',
  oren: 'chain',
  vhor: 'orbit',
  silex: 'rift',
  mote: 'chain',
  rasp: 'wing',
  keth: 'rift',

  marrow: 'chain', bastion: 'chain', seraph: 'wing', vexia: 'wing',
  vorg: 'rift', vale: 'rift', xylar: 'orbit', caldris: 'orbit',
  vespra: 'thorn', korak: 'thorn',
} as const;
const paths = new Map<HeroId, Path2D>();

export function drawCastArt(ctx: CanvasRenderingContext2D, id: HeroId, color: string,
  slot: 1 | 2, p: number, angle: number, feet: number) {
  const style = styles[id];
  const open = 1 - (1 - p) ** 4;
  const fade = 1 - p * p;
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.globalAlpha *= fade;
  // Legion devices deploy segmented optics. No spell circles on the machines.
  if (isInvader(id) || id === 'oren') {
    ctx.rotate(slot===1?angle:0);
    ctx.translate(slot===1?27:0,0);
    const radius = 13 + open * (slot===1?9:21);
    ctx.lineWidth=2;
    for(let i=0;i<4;i++){
      ctx.beginPath();
      ctx.moveTo(radius-10,-radius);ctx.lineTo(radius,-radius);ctx.lineTo(radius,10-radius);ctx.stroke();
      ctx.rotate(Math.PI/2);
    }
    ctx.fillRect(-radius,(p*2-1)*radius,2*radius,1.5);
    ctx.restore();
    return;
  }
  if (slot === 1) {
    ctx.rotate(angle);
    ctx.translate(21 + open * 15, 0);
    // A foreshortened aperture with tapered ribbons peeling away from the cast.
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.scale(1, side);
      ctx.lineWidth = 2.5;
      if (style === 'chain') {
        for (let i = 0; i < 5; i++) {
          ctx.beginPath();
          ctx.ellipse((i - 2) * 10, 13 + open * (12 - (i - 2) ** 2 * 3), 6, 3, (2 - i) * 0.42, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else if (style === 'wing' || style === 'thorn') {
        const wing = style === 'wing';
        for (let i = 0; i < 3; i++) {
          ctx.beginPath();
          ctx.moveTo(i * 5, 10);
          ctx.lineTo((wing ? -1 : 1) * (34 - i * 8) * open, 14 + i * 8);
          ctx.lineTo(i * 4 - 3, 17);
          ctx.fill();
        }
      } else if (style === 'rift') {
        ctx.beginPath();
        ctx.moveTo(-26, 9);
        ctx.lineTo(8, 28 * open);
        ctx.lineTo(2, 17);
        ctx.lineTo(34 * open, 6);
        ctx.lineTo(-6, 12);
        ctx.lineTo(-2, 19);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.ellipse(0, 0, 29 * open, 18, 0.42, 0, Math.PI);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(25 * open, 11, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    ctx.scale(0.55, 1);
  } else {
    ctx.translate(0, feet - 3);
    const count = { chain: 8, wing: 6, rift: 4, orbit: 5, thorn: 9 }[style];
    for (let i = 0; i < count; i++) {
      const a = i * Math.PI * 2 / count + p * (style === 'orbit' ? 5 : 1);
      const x = Math.cos(a) * (24 + open * 21);
      const y = Math.sin(a) * 9 - open * 24;
      ctx.beginPath();
      if (style === 'orbit' || style === 'chain') {
        ctx.ellipse(x, y, 4, style === 'orbit' ? 4 : 8, a, 0, Math.PI * 2);
        ctx.lineWidth = 2;
        ctx.stroke();
        continue;
      }
      const tilt = style === 'wing' ? x * 0.38 : style === 'rift' ? 12 : -x * 0.2;
      ctx.moveTo(x + tilt, y - (i % 2 ? 11 : 25) * open);
      ctx.lineTo(x + 3, y);
      ctx.lineTo(x, y + 6);
      ctx.lineTo(x - 3, y);
      ctx.fill();
    }
    ctx.translate(0, -open * 22);
  }
  ctx.scale(0.65 + open * 0.65, 0.65 + open * 0.65);
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + open * 1.4;
    ctx.beginPath();
    ctx.arc(0, 0, 16 + p * 6, a, a + 1.15);
    ctx.stroke();
  }
  let emblem = paths.get(id);
  if (!emblem) {
    emblem = new Path2D(emblems[id]);
    paths.set(id, emblem);
  }
  ctx.strokeStyle = '#101528';
  ctx.lineWidth = 4;
  ctx.stroke(emblem);
  ctx.strokeStyle = '#fffbe6';
  ctx.lineWidth = 1.9;
  ctx.stroke(emblem);
  ctx.restore();
}
