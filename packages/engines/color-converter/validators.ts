export function isValidHex(hex: string): boolean {
  return /^#?([a-f\d]{3,4}|[a-f\d]{6}|[a-f\d]{8})$/i.test(hex.trim());
}
