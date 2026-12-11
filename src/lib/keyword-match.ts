// keyword-match.ts — one matcher for "does this text use the main keyword?" across the
// free report: GBP business name, primary category, description, website title, H1s,
// and the keyword picker's segment filter. A text is a full match when it contains any
// keyword variation (the main keyword, the 3 Keyword Planner search terms, and Google's
// close-variant aliases) as a phrase; partial when it holds every core word of one
// variation with as many core words as the keyword (filler like "service" and qualifiers
// like "car" ignored, loose word endings, so a lone "tint" is not partial for "car window
// tinting"); and no match when it names a different segment (home vs car).
// Mirror of LSRMarketingAnalysisTool/src/lib/keyword-match.ts — keep the two in step.
// free-report-render.ts uses it to grade reports saved before the API stored these
// verdicts, and to highlight the matched words in titles and descriptions.

export type KeywordFit = 'yes' | 'partial' | 'no';

export interface KeywordMatch {
  fit: KeywordFit;
  /** Text as it appears in the input, for highlighting / labels. */
  match?: string;
  /** Variation that produced the hit. */
  variant?: string;
}

export interface KeywordMatchOptions {
  /** Close variants + other top searches; the main keyword is always included. */
  variants?: readonly string[];
  /** Extra phrases that count as full (e.g. "electrical" for electrician titles). */
  fullAliases?: readonly string[];
  /** Word prefixes that only count as partial (e.g. "plumb", "electric"). */
  weakStems?: readonly string[];
}

/** Market segments a searcher names; a text naming a different one is not a match. */
const SEGMENT_GROUPS: readonly (readonly string[])[] = [
  ['car', 'auto', 'automotive', 'vehicle', 'truck', 'suv', 'windshield', 'windscreen', 'boat', 'marine', 'rv'],
  ['home', 'house', 'residential', 'residence', 'apartment', 'condo'],
  ['commercial', 'office', 'industrial', 'storefront', 'business'],
];

/** Words that never make two services the same on their own. */
const FILLER = new Set([
  'service', 'company', 'contractor', 'specialist', 'expert', 'professional', 'pro',
  'shop', 'center', 'centre', 'local', 'best', 'top', 'cheap', 'affordable', 'near', 'me',
  'the', 'and', 'for', 'in', 'of', 'a', 'an', 'my', 'to', 'llc', 'inc', 'co', 'ltd',
  'repair', 'install', 'installation', 'installer', 'replacement', 'solution',
]);

type Token = { word: string; norm: string; stem: string; start: number; end: number };

/** Plural-insensitive form used for full phrase matches. */
function normWord(raw: string): string {
  const w = raw.toLowerCase();
  if (w.length > 4 && w.endsWith('ies')) return `${w.slice(0, -3)}y`;
  if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) return w.slice(0, -1);
  return w;
}

/** Looser root used for partial matches: tinting → tint, roofers → roof, plumber → plumb. */
function stemWord(raw: string): string {
  let w = normWord(raw);
  for (const suffix of ['ing', 'er', 'ed']) {
    if (w.endsWith(suffix) && w.length - suffix.length >= 3) {
      w = w.slice(0, -suffix.length);
      break;
    }
  }
  return w;
}

function tokenize(text: string): Token[] {
  const out: Token[] = [];
  const re = /[a-z0-9]+/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    out.push({ word: m[0].toLowerCase(), norm: normWord(m[0]), stem: stemWord(m[0]), start: m.index, end: m.index + m[0].length });
  }
  return out;
}

function segmentOf(word: string): number {
  const n = normWord(word);
  return SEGMENT_GROUPS.findIndex((group) => group.includes(n));
}

function segmentsIn(tokens: readonly Token[]): Set<number> {
  const out = new Set<number>();
  for (const t of tokens) {
    const g = segmentOf(t.word);
    if (g >= 0) out.add(g);
  }
  return out;
}

/** True when `text` names a segment (car / home / commercial) that `reference` does not. */
export function hasSegmentConflict(text: string, reference: string): boolean {
  const ref = segmentsIn(tokenize(reference));
  if (!ref.size) return false;
  const own = segmentsIn(tokenize(text));
  if (!own.size) return false;
  return ![...own].some((g) => ref.has(g));
}

/** True when `reference` names no segment, or `text` names one of the same segments. */
export function sharesSegment(text: string, reference: string): boolean {
  const ref = segmentsIn(tokenize(reference));
  if (!ref.size) return true;
  return [...segmentsIn(tokenize(text))].some((g) => ref.has(g));
}

/** Core words of a variation: no filler, no segment qualifiers. */
function coreTokens(variant: string): Token[] {
  const tokens = tokenize(variant);
  const core = tokens.filter((t) => !FILLER.has(t.norm) && segmentOf(t.word) < 0);
  return core.length ? core : tokens.filter((t) => !FILLER.has(t.norm));
}

/** Main keyword first, then unique variations without a segment conflict. */
export function keywordVariations(keyword: string, variants: readonly string[] = []): string[] {
  const main = keyword.trim().toLowerCase();
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of [main, ...variants]) {
    const v = raw.trim().toLowerCase().replace(/\s+/g, ' ');
    if (!v || seen.has(v)) continue;
    if (v !== main && hasSegmentConflict(v, main)) continue;
    seen.add(v);
    out.push(v);
  }
  return out;
}

function findPhrase(tokens: readonly Token[], phrase: readonly Token[]): [number, number] | undefined {
  if (!phrase.length || phrase.length > tokens.length) return undefined;
  // Multi-word phrases tolerate word endings ("car window tint"); a single word must be
  // exact or "plumbing" would fully match "plumber".
  const loose = phrase.length > 1;
  for (let i = 0; i + phrase.length <= tokens.length; i++) {
    let ok = true;
    for (let j = 0; j < phrase.length; j++) {
      const a = tokens[i + j]!;
      const b = phrase[j]!;
      if (loose ? a.stem !== b.stem : a.norm !== b.norm) {
        ok = false;
        break;
      }
    }
    if (ok) return [i, i + phrase.length - 1];
  }
  return undefined;
}

function sliceOf(text: string, tokens: readonly Token[], from: number, to: number): string {
  return text.slice(tokens[from]!.start, tokens[to]!.end).replace(/\s+/g, ' ');
}

/** Grade one text against the main keyword and its variations. */
export function matchKeyword(text: string | undefined, keyword: string, opts: KeywordMatchOptions = {}): KeywordMatch {
  const raw = (text ?? '').trim();
  const main = keyword.trim().toLowerCase();
  if (!raw || !main) return { fit: 'no' };
  const tokens = tokenize(raw);
  if (!tokens.length) return { fit: 'no' };

  const variations = keywordVariations(main, opts.variants);
  const fullPhrases = [...variations, ...(opts.fullAliases ?? []).map((a) => a.toLowerCase())];

  // Longest phrase first so "auto window tinting" beats "window tint".
  const byLength = [...new Set(fullPhrases)].sort((a, b) => tokenize(b).length - tokenize(a).length);
  for (const phrase of byLength) {
    const hit = findPhrase(tokens, tokenize(phrase));
    if (hit) return { fit: 'yes', match: sliceOf(raw, tokens, hit[0], hit[1]), variant: phrase };
  }

  if (hasSegmentConflict(raw, main)) return { fit: 'no' };

  // A two-word keyword needs two matching core words, so a lone "tint" (from "car tint") is
  // not a partial for "car window tinting". A one-word keyword ("house cleaning") still
  // matches on its one core word.
  const need = Math.min(2, coreTokens(main).length);
  let best: { from: number; to: number; size: number; variant: string } | undefined;
  for (const variant of variations) {
    const core = coreTokens(variant);
    if (!core.length || core.length < need) continue;
    const idx: number[] = [];
    let all = true;
    for (const c of core) {
      // Whole words only: "Qtinting" does not contain the word "tint".
      const at = tokens.findIndex((t) => t.stem === c.stem);
      if (at < 0) {
        all = false;
        break;
      }
      idx.push(at);
    }
    if (!all) continue;
    const from = Math.min(...idx);
    const to = Math.max(...idx);
    if (!best || core.length > best.size) best = { from, to, size: core.length, variant };
  }
  if (best) {
    const span = best.to - best.from < 4 ? sliceOf(raw, tokens, best.from, best.to) : tokens[best.from]!.word;
    return { fit: 'partial', match: span, variant: best.variant };
  }

  for (const stem of [...(opts.weakStems ?? [])].sort((a, b) => b.length - a.length)) {
    const s = stem.toLowerCase();
    const t = tokens.find((tok) => tok.word.startsWith(s));
    if (s.length >= 4 && t) return { fit: 'partial', match: raw.slice(t.start, t.end), variant: s };
  }
  return { fit: 'no' };
}
