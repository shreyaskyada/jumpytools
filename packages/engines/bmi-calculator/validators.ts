// Outer limits of recorded human height and weight; values outside them are almost
// certainly typos (e.g. 50 cm with 300 kg) and would produce a meaningless BMI.
export const MIN_HEIGHT_CM = 50;
export const MAX_HEIGHT_CM = 275;
export const MIN_WEIGHT_KG = 2;
export const MAX_WEIGHT_KG = 650;

/** Returns a message when the measurements are outside a realistic human range, otherwise null. */
export function getImplausibleInputMessage(heightCm: number, weightKg: number): string | null {
  if (heightCm < MIN_HEIGHT_CM || heightCm > MAX_HEIGHT_CM) {
    return `Height should be between ${MIN_HEIGHT_CM} and ${MAX_HEIGHT_CM} cm (about 1 ft 8 in to 9 ft). Please check the value.`;
  }
  if (weightKg < MIN_WEIGHT_KG || weightKg > MAX_WEIGHT_KG) {
    return `Weight should be between ${MIN_WEIGHT_KG} and ${MAX_WEIGHT_KG} kg (about 4 to 1,430 lbs). Please check the value.`;
  }
  return null;
}
