import type { PillarId } from '../utils/links';

interface TechnicalSchematicProps {
  pillar: PillarId | 'overview';
  className?: string;
}

export function TechnicalSchematic({ pillar, className = '' }: TechnicalSchematicProps) {
  if (pillar === 'manutencao') {
    return (
      <svg
        viewBox="0 0 320 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-auto ${className}`}
        aria-hidden="true"
      >
        <rect width="320" height="180" rx="10" fill="#FEF6EE" />
        <path d="M24 148H296" stroke="#D6CFC2" strokeWidth="1" />
        <circle cx="96" cy="92" r="42" stroke="#1E4D2B" strokeWidth="2" strokeDasharray="6 4" />
        <circle cx="96" cy="92" r="14" stroke="#C85A17" strokeWidth="2" />
        <path d="M96 42V64M96 120V142M46 92H68M124 92H146" stroke="#1E4D2B" strokeWidth="2" />
        <path d="M168 128L274 52" stroke="#1E4D2B" strokeWidth="3" strokeLinecap="round" />
        <path d="M238 66L284 44L270 84" stroke="#C85A17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="24" y="30" fill="#57544D" fontSize="11" fontFamily="IBM Plex Mono, monospace">
          MANUTENÇÃO · 2T / 4T · CORTE
        </text>
      </svg>
    );
  }

  if (pillar === 'pulverizacao') {
    return (
      <svg
        viewBox="0 0 320 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-auto ${className}`}
        aria-hidden="true"
      >
        <rect width="320" height="180" rx="10" fill="#FEF6EE" />
        <rect x="44" y="54" width="64" height="86" rx="8" stroke="#1E4D2B" strokeWidth="2" />
        <path d="M60 54V42H92V54" stroke="#1E4D2B" strokeWidth="2" />
        <path d="M108 118C136 118 140 84 172 84H208" stroke="#1E4D2B" strokeWidth="2" strokeLinecap="round" />
        <path d="M208 84L266 56M208 84L272 84M208 84L266 112" stroke="#C85A17" strokeWidth="2" strokeDasharray="4 4" />
        <circle cx="208" cy="84" r="5" fill="#C85A17" />
        <text x="24" y="30" fill="#57544D" fontSize="11" fontFamily="IBM Plex Mono, monospace">
          PULVERIZAÇÃO · 2L A 20L · 12V
        </text>
      </svg>
    );
  }

  if (pillar === 'agua-irrigacao') {
    return (
      <svg
        viewBox="0 0 320 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-auto ${className}`}
        aria-hidden="true"
      >
        <rect width="320" height="180" rx="10" fill="#FEF6EE" />
        <path d="M28 144H292" stroke="#D6CFC2" strokeWidth="1" />
        <rect x="48" y="88" width="44" height="56" rx="4" stroke="#1E4D2B" strokeWidth="2" />
        <path d="M70 88V58H198V116H268" stroke="#1E4D2B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="144" cy="58" r="14" fill="#FAFAF7" stroke="#C85A17" strokeWidth="2" />
        <path d="M138 58H150M144 52V64" stroke="#C85A17" strokeWidth="2" />
        <path d="M226 102C236 102 240 116 250 116C260 116 264 102 274 102" stroke="#1E4D2B" strokeWidth="2" strokeLinecap="round" />
        <text x="24" y="30" fill="#57544D" fontSize="11" fontFamily="IBM Plex Mono, monospace">
          ÁGUA · VAZÃO L/H · MCA · POÇO
        </text>
      </svg>
    );
  }

  if (pillar === 'cerca-energia') {
    return (
      <svg
        viewBox="0 0 320 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-auto ${className}`}
        aria-hidden="true"
      >
        <rect width="320" height="180" rx="10" fill="#FEF6EE" />
        <path d="M48 64V142M148 64V142M248 64V142" stroke="#1E4D2B" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M48 76H248M48 102H248M48 128H248" stroke="#D6CFC2" strokeWidth="1.5" />
        <path d="M74 96L102 96L114 72L130 120L142 96L218 96" stroke="#C85A17" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="24" y="30" fill="#57544D" fontSize="11" fontFamily="IBM Plex Mono, monospace">
          CERCA E ENERGIA · PULSO · KVA
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 460 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-auto ${className}`}
      aria-hidden="true"
    >
      <rect width="460" height="320" rx="12" fill="#FEF6EE" />
      <rect x="24" y="24" width="412" height="272" rx="8" stroke="#E6E2D8" strokeWidth="1" />
      <line x1="230" y1="24" x2="230" y2="296" stroke="#E6E2D8" strokeWidth="1" />
      <line x1="24" y1="160" x2="436" y2="160" stroke="#E6E2D8" strokeWidth="1" />

      {/* Quadrant 1: Manutenção */}
      <text x="40" y="52" fill="#1E4D2B" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        01. Manutenção
      </text>
      <circle cx="88" cy="108" r="24" stroke="#1E4D2B" strokeWidth="2" strokeDasharray="5 3" />
      <circle cx="88" cy="108" r="7" fill="#C85A17" />
      <path d="M126 124L194 82" stroke="#1E4D2B" strokeWidth="2.5" strokeLinecap="round" />

      {/* Quadrant 2: Pulverização */}
      <text x="248" y="52" fill="#1E4D2B" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        02. Pulverização
      </text>
      <rect x="258" y="80" width="36" height="48" rx="4" stroke="#1E4D2B" strokeWidth="2" />
      <path d="M294 114H344L394 88M344 114L394 114M344 114L394 136" stroke="#C85A17" strokeWidth="2" strokeDasharray="3 3" />

      {/* Quadrant 3: Água */}
      <text x="40" y="190" fill="#1E4D2B" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        03. Água e Irrigação
      </text>
      <path d="M48 258V220H148V258H202" stroke="#1E4D2B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="98" cy="220" r="10" fill="#FAFAF7" stroke="#C85A17" strokeWidth="2" />

      {/* Quadrant 4: Cerca e Energia */}
      <text x="248" y="190" fill="#1E4D2B" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        04. Cerca e Energia
      </text>
      <path d="M262 256L294 256L308 220L324 272L338 242L398 242" stroke="#C85A17" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
