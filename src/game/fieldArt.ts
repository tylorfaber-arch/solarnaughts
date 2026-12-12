import type { HazardZoneEntity, ProjectileEntity } from './types';
import type { FrontierId } from './frontier';

const TAU = 2 * Math.PI;

// The fixed outer edge shows the footprint. The inner line reaches it on the damage tick.
export function drawField(ctx: CanvasRenderingContext2D, hz: HazardZoneEntity, id: FrontierId, time: number) {
  const r = hz.radius;
  const firing = hz.triggered;
  const progress = firing ? 1 : Math.max(0, 1 - hz.timer / hz.maxTimer);
  const life = firing ? Math.max(0, Math.min(1, hz.timer / 0.28)) : 1;
  ctx.translate(hz.x, hz.y);
  ctx.strokeStyle = hz.team === 'red' ? '#ff6673' : '#74dfff';
  ctx.fillStyle = hz.color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, TAU);
  ctx.globalAlpha = life * (firing ? 0.26 : 0.09);
  ctx.fill();
  ctx.globalAlpha = life * 0.94;
  ctx.stroke();
  ctx.strokeStyle = hz.color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(1, r * progress), 0, TAU);
  ctx.stroke();
  const count =
    id === 'mote'
      ? 6
      : id === 'silex' || id === 'rasp'
        ? 4
        : id === 'vhor'
          ? 3
          : id === 'ysra'
            ? 6
            : id === 'keth'
              ? 3
              : id === 'oren'
                ? 4
                : id === 'neris'
                  ? 5
                  : 8;
  const length = r * (firing ? 1.3 - life * 0.4 : 0.24 + progress * 0.36);
  for (let i = 0; i < count; i++) {
    ctx.save();
    ctx.rotate((TAU * i) / count + (id === 'neris' ? time * 3 : id === 'oren' ? Math.PI / 4 : 0));
    ctx.beginPath();
    if (id === 'vhor') {
      ctx.ellipse(0, 0, r * (0.8 - progress * 0.52), r * 0.16, time * 2, 0, TAU);
      ctx.moveTo(0, -r);
      ctx.lineTo(-7, -r + 15);
      ctx.lineTo(7, -r + 15);
      ctx.closePath();
      ctx.fill();
    } else if (id === 'mote') {
      const a = TAU / 6;
      ctx.moveTo(0, -length);
      ctx.lineTo(length * Math.sin(a), -length * Math.cos(a));
      ctx.rect(-4, -length - 4, 8, 8);
      ctx.fill();
    } else if (id === 'silex') {
      const d = r * (1 - progress * 0.8);
      ctx.moveTo(0, -d);
      ctx.lineTo(-10, -d - 16);
      ctx.lineTo(0, -d - 10);
      ctx.lineTo(10, -d - 16);
      ctx.closePath();
      ctx.fill();
    } else if (id === 'rasp') {
      ctx.rotate(Math.PI / 4);
      ctx.moveTo(-6, -r);
      ctx.lineTo(0, -r + length);
      ctx.lineTo(7, -r * 0.85);
      ctx.closePath();
      ctx.fill();
    } else if (id === 'ysra') {
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -length);
      ctx.moveTo(-length * 0.21, -length * 0.7);
      ctx.lineTo(0, -length * 0.51);
      ctx.lineTo(length * 0.21, -length * 0.7);
    } else if (id === 'neris') {
      ctx.moveTo(0, -r * 0.9);
      ctx.quadraticCurveTo(length, 0, 0, -8);
    } else if (id === 'ferren') {
      ctx.moveTo(-5, -6);
      ctx.quadraticCurveTo(-14, -length * 0.6, 0, -length);
      ctx.quadraticCurveTo(-2, -length * 0.5, 7, -5);
      ctx.fill();
    } else {
      const d = r - length * 0.72;
      ctx.moveTo(-14, -d - 10);
      ctx.lineTo(0, -d);
      ctx.lineTo(14, -d - 10);
      ctx.moveTo(0, -r);
      ctx.lineTo(0, -r + 9);
    }
    ctx.stroke();
    ctx.restore();
  }
  if (firing) {
    ctx.globalAlpha = life;
    ctx.fillStyle = '#fff9df';
    if (id === 'keth') ctx.fillRect(-2, -hz.y, 4, hz.y + 12);
    if (id === 'ysra' || id === 'ferren') {
      for (let i = -2; i <= 2; i++) {
        const x = i * r * 0.32,
          height = r * (1.7 - Math.abs(i) * 0.37) * (1 - life ** 4);
        ctx.beginPath();
        ctx.moveTo(x - 10, 12);
        ctx.lineTo(x + i * 13, -height);
        ctx.lineTo(x + 10, 12);
        ctx.fill();
      }
    }
  }
}

export function drawFrontierShot(ctx: CanvasRenderingContext2D, p: ProjectileEntity, angle: number) {
  ctx.rotate(angle);
  ctx.fillStyle = p.color;
  ctx.strokeStyle = '#fffbe7';
  ctx.lineWidth = 1.45;
  ctx.beginPath();
  switch (p.kind) {
    case 'ysra':
      ctx.moveTo(16, 0);
      ctx.lineTo(-3, -5);
      ctx.lineTo(-12, 0);
      ctx.lineTo(-3, 5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'white';
      ctx.fillRect(-6, -1, 17, 2);
      break;
    case 'ferren':
      ctx.moveTo(-24, 0);
      ctx.quadraticCurveTo(9, -16, 9, 0);
      ctx.quadraticCurveTo(9, 16, -24, 0);
      ctx.fill();
      ctx.fillStyle = '#fff4a6';
      ctx.beginPath();
      ctx.arc(2, 0, 4, 0, TAU);
      ctx.fill();
      break;
    case 'neris':
      ctx.fillStyle = '#281339';
      ctx.arc(0, 0, 7, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(2, -2, 3, 0, TAU);
      ctx.fill();
      break;
    case 'oren':
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 5;
      ctx.moveTo(-6, -p.radius);
      ctx.lineTo(7, 0);
      ctx.lineTo(-6, p.radius);
      ctx.stroke();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = 'white';
      ctx.stroke();
      break;
    case 'vhor':
      ctx.arc(0, 0, 9, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#14082a';
      ctx.beginPath();
      ctx.arc(0, 0, 6, 0, TAU);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(0, 0, 14, 3, -0.45, 0, TAU);
      ctx.stroke();
      break;
    case 'mote':
      ctx.arc(0, 0, 7, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#211824';
      ctx.fillRect(-10, -8, 9, 4);
      ctx.fillRect(-10, 4, 9, 4);
      ctx.fillRect(0, -3, 6, 6);
      break;
    case 'silex':
      ctx.moveTo(13, 0);
      ctx.lineTo(-10, -6);
      ctx.lineTo(-6, 0);
      ctx.lineTo(-10, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    case 'rasp':
      ctx.moveTo(16, 0);
      ctx.lineTo(-12, -7);
      ctx.lineTo(-7, 0);
      ctx.lineTo(-15, 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-17, 0);
      ctx.lineTo(13, 0);
      ctx.stroke();
      break;
    case 'keth':
      ctx.fillRect(-15, -2, 25, 4);
      ctx.fillStyle = '#fff';
      ctx.fillRect(-5, -1, 16, 2);
      break;
  }
}
