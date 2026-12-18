import { shuffleArray } from '../../quiz.js';

export function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function createRng(seed) {
  let a = (typeof seed === 'number' ? seed : hashString(String(seed))) >>> 0;
  return function rng() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Build five unique formatted options and return the correct answer index
 * after deterministic shuffling.
 */
export function makeOptions(answer, wrongValues, rng, format = (v) => String(v)) {
  const correct = format(answer);
  const seen = new Set([correct]);
  const wrong = [];
  for (const value of wrongValues) {
    const text = format(value);
    if (seen.has(text)) continue;
    seen.add(text);
    wrong.push(text);
    if (wrong.length === 4) break;
  }
  if (wrong.length < 4) throw new Error('Butuh minimal 5 opsi unik');
  const options = shuffleArray([correct, ...wrong], rng);
  return { options, answer: options.indexOf(correct) };
}
