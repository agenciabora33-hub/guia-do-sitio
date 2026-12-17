import type { CategoryId, PillarId } from '../utils/links';
import type { TechnicalGuide } from './guideTypes';
import {
  CORTADORES_GUIDE,
  MOTOSSERRAS_GUIDE,
  PULVERIZADORES_GUIDE,
  ROCADEIRAS_GUIDE,
} from './guidesPart1';
import {
  BOMBAS_PRESSURIZADORAS_GUIDE,
  BOMBAS_SUBMERSAS_GUIDE,
  CERCA_ELETRICA_GUIDE,
  GERADORES_GUIDE,
} from './guidesPart2';

export type { GuideFaq, ProductGuideEntry, TechnicalGuide } from './guideTypes';

export const ALL_GUIDES: TechnicalGuide[] = [
  ROCADEIRAS_GUIDE,
  MOTOSSERRAS_GUIDE,
  CORTADORES_GUIDE,
  PULVERIZADORES_GUIDE,
  BOMBAS_PRESSURIZADORAS_GUIDE,
  BOMBAS_SUBMERSAS_GUIDE,
  CERCA_ELETRICA_GUIDE,
  GERADORES_GUIDE,
];

export const GUIDES_BY_CATEGORY: Record<CategoryId, TechnicalGuide> = {
  'rocadeiras-gasolina': ROCADEIRAS_GUIDE,
  'motosserras-gasolina': MOTOSSERRAS_GUIDE,
  'cortadores-grama': CORTADORES_GUIDE,
  pulverizadores: PULVERIZADORES_GUIDE,
  'bombas-pressurizadoras': BOMBAS_PRESSURIZADORAS_GUIDE,
  'bombas-submersas': BOMBAS_SUBMERSAS_GUIDE,
  'cerca-eletrica': CERCA_ELETRICA_GUIDE,
  'geradores-energia': GERADORES_GUIDE,
};

export function getGuidesByPillar(pillar: PillarId): TechnicalGuide[] {
  return ALL_GUIDES.filter((g) => g.pillar === pillar);
}
