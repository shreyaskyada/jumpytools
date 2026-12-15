import { Tool } from "@/types/tool";

// Optimal string alignment distance (Levenshtein plus adjacent swaps, so "jsno" → "json" is 1).
function editDistance(a: string, b: string): number {
  const rows = a.length + 1;
  const cols = b.length + 1;
  const d: number[][] = Array.from({ length: rows }, (_, i) =>
    Array.from({ length: cols }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < cols; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let best = Math.min(d[i - 1]![j]! + 1, d[i]![j - 1]! + 1, d[i - 1]![j - 1]! + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        best = Math.min(best, d[i - 2]![j - 2]! + 1);
      }
      d[i]![j] = best;
    }
  }
  return d[a.length]![b.length]!;
}

function words(text: string): string[] {
  return text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
}

// A query word matches a tool word if it is a prefix of it, or a close misspelling.
function wordMatches(queryWord: string, toolWord: string): boolean {
  if (toolWord.startsWith(queryWord)) return true;
  if (queryWord.length < 4) return false;
  const allowed = queryWord.length >= 8 ? 2 : 1;
  // Compare against the same-length prefix too, so "formater" still finds "formatter"
  const prefix = toolWord.slice(0, queryWord.length);
  return editDistance(queryWord, toolWord) <= allowed || editDistance(queryWord, prefix) <= allowed;
}

/** True when every word of the query matches the tool's title, description or category. */
export function matchesToolSearch(tool: Tool, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const haystack = `${tool.title} ${tool.description} ${tool.category} ${tool.slug}`.toLowerCase();
  if (haystack.includes(q)) return true;
  const toolWords = words(haystack);
  return words(q).every((qw) => toolWords.some((tw) => wordMatches(qw, tw)));
}
