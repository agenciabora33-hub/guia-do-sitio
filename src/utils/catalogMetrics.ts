/**
 * Pure helpers for product verification dates and 1-star complaint ratio over total ad sales.
 * Kept framework-free so unit tests (node:test) and validators can reuse them directly.
 */

export interface OneStarSalesRate {
  percentValue: number;
  percentLabel: string;
  label: string;
}

function formatSalesFloorPtBr(salesFloor: number): string {
  if (salesFloor >= 1000 && salesFloor % 1000 === 0) {
    return `${(salesFloor / 1000).toFixed(0)} mil`;
  }
  return String(salesFloor);
}

/**
 * Calculates ONLY 1-star ratings divided by total sales floor of the ad.
 * Never divides by read comments and never adds 2-star ratings.
 * Example: (15, 500) -> "~3% considerando o número de vendas >500 vendas".
 */
export function formatOneStarSalesRatePtBr(
  oneStarCount: number,
  salesFloor: number
): OneStarSalesRate | null {
  if (
    !Number.isFinite(oneStarCount) ||
    !Number.isFinite(salesFloor) ||
    oneStarCount < 0 ||
    salesFloor <= 0
  ) {
    return null;
  }

  const pct = (oneStarCount / salesFloor) * 100;
  const rounded = Math.round(pct * 10) / 10;
  const percentLabel = Number.isInteger(rounded)
    ? `${rounded}%`
    : `${rounded.toFixed(1).replace('.', ',')}%`;
  const salesText = formatSalesFloorPtBr(salesFloor);

  return {
    percentValue: rounded,
    percentLabel,
    label: `~${percentLabel} considerando o número de vendas >${salesText} vendas`,
  };
}

export function extractVerificationDates(text: string): string[] {
  const patterns = [
    /Todas as informações foram verificadas em (\d{2}\/\d{2}\/\d{4})/gi,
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
