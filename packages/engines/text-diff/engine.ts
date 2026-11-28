import { diffChars, diffWords, diffLines, Change } from 'diff';

export function computeDiff(
  original: string,
  modified: string,
  mode: 'chars' | 'words' | 'lines'
): Change[] {
  if (!original && !modified) {
    return [];
  }

  try {
    if (mode === 'chars') {
      return diffChars(original, modified);
    } else if (mode === 'words') {
      return diffWords(original, modified);
    } else {
      // Treat "dog" and "dog\n" as the same line, so a missing newline at the end of one
      // text doesn't show the unchanged last line as removed and re-added.
      return diffLines(original, modified, { ignoreNewlineAtEof: true });
    }
  } catch (e) {
    console.error('Diff computation error:', e);
    return [];
  }
}
export type { Change };
