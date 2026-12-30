export interface GreetingPersonalization {
  to: string;
  from: string;
  note: string;
  autostart: boolean;
}

export interface SkyWish {
  id: string;
  text: string;
  createdAt: number;
}

export const DEFAULT_GREETING: Omit<GreetingPersonalization, 'autostart'> = {
  to: 'папочка',
  from: 'с гордостью и любовью',
  note: 'Спасибо, что всегда остаёшься моей главной опорой и лучшим примером того, каким должен быть человек.',
};

export const MAX_FIELD_LENGTH = {
  to: 48,
  from: 64,
  note: 220,
  wish: 120,
} as const;

export function sanitizeField(value: string | null | undefined, maxLength: number): string {
  if (!value) return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

export function parseGreetingParams(search: string): GreetingPersonalization {
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  const to = sanitizeField(params.get('to'), MAX_FIELD_LENGTH.to) || DEFAULT_GREETING.to;
  const from = sanitizeField(params.get('from'), MAX_FIELD_LENGTH.from) || DEFAULT_GREETING.from;
  const note = sanitizeField(params.get('note'), MAX_FIELD_LENGTH.note) || DEFAULT_GREETING.note;
  const autostart = params.get('autostart') === '1';

  return { to, from, note, autostart };
}

export function buildGreetingUrl(
  baseUrl: string,
  personalization: Partial<Omit<GreetingPersonalization, 'autostart'>>,
): string {
  const cleanedBase = baseUrl.trim() || 'https://example.com/';
  let url: URL;
  try {
    url = new URL(cleanedBase);
  } catch {
    return cleanedBase;
  }

  url.search = '';
  const to = sanitizeField(personalization.to, MAX_FIELD_LENGTH.to);
  const from = sanitizeField(personalization.from, MAX_FIELD_LENGTH.from);
  const note = sanitizeField(personalization.note, MAX_FIELD_LENGTH.note);

  if (to && to !== DEFAULT_GREETING.to) {
    url.searchParams.set('to', to);
  }
  if (from && from !== DEFAULT_GREETING.from) {
    url.searchParams.set('from', from);
  }
  if (note && note !== DEFAULT_GREETING.note) {
    url.searchParams.set('note', note);
  }

  return url.toString();
}

export function isLocalhostUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return (
      parsed.hostname === 'localhost' ||
      parsed.hostname === '127.0.0.1' ||
      parsed.hostname === '0.0.0.0'
    );
  } catch {
    return false;
  }
}

export function pluralizeRu(count: number, one: string, few: string, many: string): string {
  const abs = Math.abs(Math.floor(count));
  const mod100 = abs % 100;
  const mod10 = abs % 10;

  if (mod100 >= 11 && mod100 <= 14) return many;
  if (mod10 === 1) return one;
  if (mod10 >= 2 && mod10 <= 4) return few;
  return many;
}

const BLOCKED_WISH_PATTERNS = [
  /захар\s+сдох/i,
  /сдох(ни|нет|ла|ли)?/i,
  /нахуй|похуй|хуй|пизд|ебан|ёбан|бляд/i,
];

export function isWishAppropriate(text: string): boolean {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) return false;
  return !BLOCKED_WISH_PATTERNS.some((pattern) => pattern.test(normalized));
}

export function createSkyWish(rawText: string, now = Date.now()): SkyWish | null {
  const text = sanitizeField(rawText, MAX_FIELD_LENGTH.wish);
  if (!text || !isWishAppropriate(text)) return null;
  const suffix = Math.random().toString(36).slice(2, 7);
  return {
    id: `wish_${now}_${suffix}`,
    text,
    createdAt: now,
  };
}

export function parseStoredWishes(raw: string | null): SkyWish[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is SkyWish => {
        if (!item || typeof item !== 'object') return false;
        const candidate = item as Record<string, unknown>;
        return (
          typeof candidate.id === 'string' &&
          typeof candidate.text === 'string' &&
          isWishAppropriate(candidate.text) &&
          typeof candidate.createdAt === 'number'
        );
      })
      .slice(0, 12);
  } catch {
    return [];
  }
}
