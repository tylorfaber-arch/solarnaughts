// Keep client prediction and authoritative movement on the same impulse.
// A held jump takes priority so hovering and jump-pad launches stay intentional.
export function fastFallSpeed(vy: number, holdingJump: boolean): number {
  return holdingJump ? vy : Math.max(vy, 660);
}
