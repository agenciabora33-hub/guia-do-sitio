/**
 * Pure helpers for product verification dates and review complaint ratios.
 * Kept framework-free so unit tests (node:test) and validators can reuse them directly.
 */

export function formatComplaintRatePtBr(
  oneStarCount: number,
  twoStarCount: number,
  sampleComments: number
): string | null {
  if (
    !Number.isFinite(oneStarCount) ||
    !Number.isFinite(twoStarCount) ||
    !Number.isFinite(sampleComments) ||
    oneStarCount < 0 ||
    twoStarCount < 0 ||
    sampleComments <= 0
  ) {
    return null;
  }

  const totalComplaints = oneStarCount + twoStarCount;
  const pct = (totalComplaints / sampleComments) * 100;
  return `${pct.toFixed(1).replace('.', ',')}%`;
}

export function extractVerificationDates(text: string): string[] {
  const patterns = [
    /Valores verificados em (\d{2}\/\d{2}\/\d{4})/gi,
    /Dados conferidos em (\d{2}\/\d{2}\/\d{4})/gi,
    /conferidos em (\d{2}\/\d{2}\/\d{4})/gi,
    /coleta de (\d{2}\/\d{2}\/\d{4})/gi,
    /Registro conferido em (\d{2}\/\d{2}\/\d{4})/gi,
    /lidos em (\d{2}\/\d{2}\/\d{4})/gi,
  ];
  const found = new Set<string>();
  for (const regex of patterns) {
    for (const match of text.matchAll(regex)) {
      if (match[1]) {
        found.add(match[1]);
      }
    }
  }
  return [...found];
}
