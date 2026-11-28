export function parseNames(input: string): string[] {
  return input
    .split(/\r?\n/)
    .map((name) => name.trim())
    .filter((name) => name.length > 0);
}

export function easeOutQuart(x: number): number {
  return 1 - Math.pow(1 - x, 4);
}

// The pointer is drawn at 12 o'clock. Canvas angles start at 3 o'clock and grow
// clockwise, so the top of the wheel is 3π/2.
export const POINTER_ANGLE = (3 * Math.PI) / 2;

/** Index of the slice under the pointer, given the wheel's rotation in radians. */
export function getPointerIndex(rotation: number, count: number, pointerAngle: number = POINTER_ANGLE): number {
  if (count <= 0) return -1;
  const fullTurn = 2 * Math.PI;
  const arc = fullTurn / count;
  // Slice i spans [rotation + i·arc, rotation + (i + 1)·arc); find which one covers the pointer.
  const offset = (((pointerAngle - rotation) % fullTurn) + fullTurn) % fullTurn;
  return Math.min(count - 1, Math.floor(offset / arc));
}
