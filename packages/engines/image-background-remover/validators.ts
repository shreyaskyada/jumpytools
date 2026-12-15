export function isValidImageType(mimeType: string): boolean {
  return ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/bmp'].includes(mimeType);
}

export const MAX_FILE_SIZE = 20 * 1024 * 1024; // 20MB

export function isValidFileSize(size: number): boolean {
  return size <= MAX_FILE_SIZE;
}
