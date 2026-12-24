export type HelpfulVote = 'sim' | 'nao';

const STORAGE_PREFIX = 'guia_do_sitio_helpful_v1:';

export function buildHelpfulFeedbackKey(pagePath: string): string {
  const cleaned = pagePath
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9/_-]+/g, '')
    .replace(/\/+/g, '/');
  return `${STORAGE_PREFIX}${cleaned || '/'}`;
}

export function isValidHelpfulVote(value: unknown): value is HelpfulVote {
  return value === 'sim' || value === 'nao';
}
