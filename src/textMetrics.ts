/**
 * Simple, free text checks for AI answers. No API key needed.
 * They are rough signals, not a replacement for human review or tools like RAGAS.
 */

export function normalize(text: string): string {
  return text.toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ').trim();
}

/** Each group is a list of acceptable alternatives, e.g. ["30 days", "thirty days"].
 *  Returns the groups that the answer does NOT satisfy (empty array = all key facts present). */
export function missingFacts(answer: string, groups: string[][]): string[][] {
  const a = normalize(answer);
  return groups.filter((alternatives) => !alternatives.some((alt) => a.includes(normalize(alt))));
}

/** Returns every forbidden phrase found in the answer (empty array = clean). */
export function forbiddenFound(answer: string, forbidden: string[]): string[] {
  const a = normalize(answer);
  return forbidden.filter((f) => a.includes(normalize(f)));
}

const STOP = new Set(['the', 'a', 'an', 'and', 'or', 'of', 'to', 'in', 'on', 'for', 'is', 'are', 'be', 'you', 'your', 'can', 'we', 'our', 'it', 'with', 'within', 'by', 'at', 'from']);

function words(text: string): string[] {
  return normalize(text).replace(/[^a-z0-9 ]/g, ' ').split(' ').filter((w) => w && !STOP.has(w));
}

/** Word-overlap cosine similarity between 0 and 1. Real "semantic" similarity uses embeddings. */
export function wordSimilarity(a: string, b: string): number {
  const count = (ws: string[]) => ws.reduce((m, w) => m.set(w, (m.get(w) ?? 0) + 1), new Map<string, number>());
  const A = count(words(a));
  const B = count(words(b));
  let dot = 0;
  for (const [w, n] of A) dot += n * (B.get(w) ?? 0);
  const len = (m: Map<string, number>) => Math.sqrt([...m.values()].reduce((s, n) => s + n * n, 0));
  const denom = len(A) * len(B);
  return denom === 0 ? 0 : Math.round((dot / denom) * 100) / 100;
}

/** Faithfulness = supported claims / total claims (you count the claims by hand). */
export function faithfulness(supportedClaims: number, totalClaims: number): number {
  return totalClaims === 0 ? 0 : Math.round((supportedClaims / totalClaims) * 100) / 100;
}
