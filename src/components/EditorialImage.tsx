import { useState } from 'react';
import { Compass, Droplets, Sprout, Wrench, Zap } from 'lucide-react';
import type { PillarId } from '../utils/links.ts';

export type EditorialImageKey = PillarId | 'overview';

interface EditorialImageMeta {
  src: string;
  alt: string;
  caption: string;
  figureCode: string;
  aspectClass: string;
}

const EDITORIAL_IMAGES: Record<EditorialImageKey, EditorialImageMeta> = {
  overview: {
    src: '/images/hero_sitio_rural.jpg',
    alt: 'Produtores rurais analisando ficha técnica em propriedade brasileira ao lado de roçadeira, motosserra, pulverizador costal, eletrificador solar e bomba d’água',
    caption: 'Infraestrutura rural em foco: manutenção de terreno, manejo, captação de água e energia.',
    figureCode: 'Fig. 01',
    aspectClass: 'aspect-video',
  },
  manutencao: {
    src: '/src/assets/images/pillar_manutencao_terreno_1797552972484.jpg',
    alt: 'Roçadeira a gasolina e motosserra apoiadas em bancada de madeira rústica diante de pomar e gramado aparado',
    caption: 'Roçadeiras, motosserras e cortadores dimensionados para limpeza de pasto, poda e gramados.',
    figureCode: 'Pilar 01',
    aspectClass: 'aspect-video',
  },
  pulverizacao: {
    src: '/src/assets/images/pillar_pulverizacao_agricola_1797552973379.jpg',
    alt: 'Pulverizador costal agrícola sobre banco de madeira junto a horta irrigada e pomar cítrico em propriedade rural',
    caption: 'Pulverizadores de compressão prévia, costais manuais e elétricos 12V para hortas e pomares.',
    figureCode: 'Pilar 02',
    aspectClass: 'aspect-video',
  },
  'agua-irrigacao': {
    src: '/src/assets/images/pillar_agua_irrigacao_1797552972396.jpg',
    alt: 'Instalação hidráulica rural com bomba d’água, manômetro e registros de latão junto a reservatório e horta irrigada',
    caption: 'Pressurização da sede rural e captação ou drenagem com bombas submersas e submersíveis.',
    figureCode: 'Pilar 03',
    aspectClass: 'aspect-video',
  },
  'cerca-energia': {
    src: '/src/assets/images/pillar_cerca_energia_1797552972897.jpg',
    alt: 'Linha de cerca elétrica rural com mourões de eucalipto tratado, isoladores de porcelana e pastagem ao entardecer',
    caption: 'Eletrificadores de cerca para piquetes e contingência elétrica com geradores e estações.',
    figureCode: 'Pilar 04',
    aspectClass: 'aspect-video',
  },
};

function FallbackIcon({ imageKey }: { imageKey: EditorialImageKey }) {
  const cls = 'h-8 w-8 text-[#1E4D2B]';
  switch (imageKey) {
    case 'manutencao':
      return <Wrench className={cls} aria-hidden="true" />;
    case 'pulverizacao':
      return <Sprout className={cls} aria-hidden="true" />;
    case 'agua-irrigacao':
      return <Droplets className={cls} aria-hidden="true" />;
    case 'cerca-energia':
      return <Zap className={cls} aria-hidden="true" />;
    default:
      return <Compass className={cls} aria-hidden="true" />;
  }
}

interface EditorialImageProps {
  imageKey: EditorialImageKey;
  showCaption?: boolean;
  fillHeight?: boolean;
  className?: string;
  imageClassName?: string;
}

export function EditorialImage({
  imageKey,
  showCaption = true,
  fillHeight = false,
  className = '',
  imageClassName = '',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);
  const meta = EDITORIAL_IMAGES[imageKey];

  return (
    <figure className={`overflow-hidden ${className}`}>
      <div
        className={`relative w-full overflow-hidden bg-[#EBE6DF] ${meta.aspectClass} ${
          fillHeight ? 'flex-1 lg:aspect-auto lg:min-h-[300px]' : ''
        }`}
      >
        {failed ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#FEF6EE] via-[#F4EFE4] to-[#E6E2D8] p-6 text-center">
            <FallbackIcon imageKey={imageKey} />
            <p className="font-display text-sm font-bold text-[#1C1B18] max-w-xs">{meta.caption}</p>
          </div>
        ) : (
          <img
            src={meta.src}
            alt={meta.alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`h-full w-full object-cover ${imageClassName}`}
          />
        )}
      </div>
      {showCaption && (
        <figcaption className="border-t border-[#E6E2D8] bg-[#FEF6EE] px-4 py-2.5 text-xs leading-relaxed text-[#57544D]">
          <span className="font-mono font-medium text-[#1E4D2B]">{meta.figureCode}</span>
          <span aria-hidden="true" className="mx-1.5 text-[#D6CFC2]">
            ·
          </span>
          <span>{meta.caption}</span>
        </figcaption>
      )}
    </figure>
  );
}
