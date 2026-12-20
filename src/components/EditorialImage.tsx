import { useState } from 'react';
import { Compass, Droplets, Sprout, Wrench, Zap } from 'lucide-react';
import type { PillarId } from '../utils/links.ts';

export type EditorialImageKey = PillarId | 'overview';

interface EditorialImageMeta {
  avifSrcSet: string;
  webpSrcSet: string;
  src: string;
  sizes: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  figureCode: string;
  aspectClass: string;
}

export const EDITORIAL_IMAGES: Record<EditorialImageKey, EditorialImageMeta> = {
  overview: {
    avifSrcSet:
      '/images/opt/hero_sitio_rural-640w.avif 640w, /images/opt/hero_sitio_rural-1040w.avif 1040w',
    webpSrcSet:
      '/images/opt/hero_sitio_rural-640w.webp 640w, /images/opt/hero_sitio_rural-1040w.webp 1040w',
    src: '/images/opt/hero_sitio_rural-1040w.jpg',
    sizes: '(max-width: 1023px) calc(100vw - 32px), 518px',
    width: 1040,
    height: 585,
    alt: 'Produtores rurais analisando ficha técnica em propriedade brasileira ao lado de roçadeira, motosserra, pulverizador costal, eletrificador solar e bomba d’água',
    caption: 'Infraestrutura rural em foco: manutenção de terreno, manejo, captação de água e energia.',
    figureCode: 'Fig. 01',
    aspectClass: 'aspect-video',
  },
  manutencao: {
    avifSrcSet:
      '/images/opt/pillar-manutencao-540w.avif 540w, /images/opt/pillar-manutencao-800w.avif 800w',
    webpSrcSet:
      '/images/opt/pillar-manutencao-540w.webp 540w, /images/opt/pillar-manutencao-800w.webp 800w',
    src: '/images/opt/pillar-manutencao-800w.jpg',
    sizes: '(max-width: 767px) calc(100vw - 32px), 526px',
    width: 800,
    height: 450,
    alt: 'Roçadeira a gasolina com guidão e cinto apoiada em mourão de cerca ao lado de motosserra sobre tora, viseira e luvas de proteção em sítio brasileiro',
    caption: 'Roçadeiras, motosserras e cortadores dimensionados para limpeza de pasto, poda e gramados.',
    figureCode: 'Pilar 01',
    aspectClass: 'aspect-video',
  },
  pulverizacao: {
    avifSrcSet:
      '/images/opt/pillar-pulverizacao-540w.avif 540w, /images/opt/pillar-pulverizacao-800w.avif 800w',
    webpSrcSet:
      '/images/opt/pillar-pulverizacao-540w.webp 540w, /images/opt/pillar-pulverizacao-800w.webp 800w',
    src: '/images/opt/pillar-pulverizacao-800w.jpg',
    sizes: '(max-width: 767px) calc(100vw - 32px), 526px',
    width: 800,
    height: 446,
    alt: 'Pulverizador costal agrícola sobre banco de madeira junto a horta irrigada e pomar cítrico em propriedade rural',
    caption: 'Pulverizadores de compressão prévia, costais manuais e elétricos 12V para hortas e pomares.',
    figureCode: 'Pilar 02',
    aspectClass: 'aspect-video',
  },
  'agua-irrigacao': {
    avifSrcSet:
      '/images/opt/pillar-agua-irrigacao-540w.avif 540w, /images/opt/pillar-agua-irrigacao-800w.avif 800w',
    webpSrcSet:
      '/images/opt/pillar-agua-irrigacao-540w.webp 540w, /images/opt/pillar-agua-irrigacao-800w.webp 800w',
    src: '/images/opt/pillar-agua-irrigacao-800w.jpg',
    sizes: '(max-width: 767px) calc(100vw - 32px), 526px',
    width: 800,
    height: 450,
    alt: 'Bomba d’água elétrica sob abrigo metálico com encanamento de PVC, caixa d’água elevada e linhas de irrigação por gotejamento em horta rural',
    caption: 'Pressurização da sede rural e captação ou drenagem com bombas submersas e submersíveis.',
    figureCode: 'Pilar 03',
    aspectClass: 'aspect-video',
  },
  'cerca-energia': {
    avifSrcSet:
      '/images/opt/pillar-cerca-energia-540w.avif 540w, /images/opt/pillar-cerca-energia-800w.avif 800w',
    webpSrcSet:
      '/images/opt/pillar-cerca-energia-540w.webp 540w, /images/opt/pillar-cerca-energia-800w.webp 800w',
    src: '/images/opt/pillar-cerca-energia-800w.jpg',
    sizes: '(max-width: 767px) calc(100vw - 32px), 526px',
    width: 800,
    height: 446,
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
  priority?: boolean;
  className?: string;
  imageClassName?: string;
}

export function EditorialImage({
  imageKey,
  showCaption = true,
  fillHeight = false,
  priority = false,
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
          <picture className="block h-full w-full">
            <source type="image/avif" srcSet={meta.avifSrcSet} sizes={meta.sizes} />
            <source type="image/webp" srcSet={meta.webpSrcSet} sizes={meta.sizes} />
            <img
              src={meta.src}
              alt={meta.alt}
              width={meta.width}
              height={meta.height}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              fetchPriority={priority ? 'high' : undefined}
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
              className={`h-full w-full object-cover ${imageClassName}`}
            />
          </picture>
        )}
      </div>
      {showCaption && (
        <figcaption className="border-t border-[#D6CFC2] bg-[#FEF6EE] px-4 py-2.5 text-sm leading-relaxed text-[#3D3A34]">
          <span className="font-mono font-semibold text-[#1E4D2B]">{meta.figureCode}</span>
          <span aria-hidden="true" className="mx-1.5 text-[#D6CFC2]">
            ·
          </span>
          <span>{meta.caption}</span>
        </figcaption>
      )}
    </figure>
  );
}
