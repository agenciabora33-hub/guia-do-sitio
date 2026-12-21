import { useEffect, useState } from 'react';
import { Camera } from 'lucide-react';
import type { ProductImageMeta } from '../data/catalog';

interface ProductPhotoFrameProps {
  image?: ProductImageMeta;
  productName: string;
  compact?: boolean;
  priority?: boolean;
  fallbackSrc?: string;
}

const DEFAULT_LOCAL_FALLBACK = '/images/brand/logo-416w.webp';

const OPT_SRCSETS: Record<string, { avif: string; webp: string }> = {
  '/images/produtos/rocadeira-2t-aparador-motopoda-yosaka-63cc.webp': {
    avif: '/images/opt/yosaka-63cc-320w.avif 320w, /images/opt/yosaka-63cc-600w.avif 600w',
    webp: '/images/opt/yosaka-63cc-320w.webp 320w, /images/opt/yosaka-63cc-600w.webp 600w',
  },
  '/images/produtos/rocadeira-knakasaki-75cc-motopoda.webp': {
    avif: '/images/opt/knakasaki-75cc-320w.avif 320w, /images/opt/knakasaki-75cc-600w.avif 600w',
    webp: '/images/opt/knakasaki-75cc-320w.webp 320w, /images/opt/knakasaki-75cc-600w.webp 600w',
  },
  '/images/produtos/rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina.webp': {
    avif: '/images/opt/nakasaki-78cc-320w.avif 320w, /images/opt/nakasaki-78cc-600w.avif 600w',
    webp: '/images/opt/nakasaki-78cc-320w.webp 320w, /images/opt/nakasaki-78cc-600w.webp 600w',
  },
  '/images/produtos/rocadeira-gasolina-52cc-4-em-1-mestri-m-402.webp': {
    avif: '/images/opt/mestri-m402-320w.avif 320w, /images/opt/mestri-m402-600w.avif 600w',
    webp: '/images/opt/mestri-m402-320w.webp 320w, /images/opt/mestri-m402-600w.webp 600w',
  },
  '/images/produtos/rocadeira-fortg-fg9130-43cc-semi-profissional-2t.webp': {
    avif: '/images/opt/fortg-fg9130-320w.avif 320w, /images/opt/fortg-fg9130-600w.avif 600w',
    webp: '/images/opt/fortg-fg9130-320w.webp 320w, /images/opt/fortg-fg9130-600w.webp 600w',
  },
  '/images/produtos/rocadeira-lateral-4-em-1-52cc-the-black-tools.webp': {
    avif: '/images/opt/the-black-tools-52cc-320w.avif 320w, /images/opt/the-black-tools-52cc-600w.avif 600w',
    webp: '/images/opt/the-black-tools-52cc-320w.webp 320w, /images/opt/the-black-tools-52cc-600w.webp 600w',
  },
  '/images/produtos/motosserra-a-gasolina-stihl-ms-162.webp': {
    avif: '/images/opt/stihl-ms-162-320w.avif 320w, /images/opt/stihl-ms-162-600w.avif 600w',
    webp: '/images/opt/stihl-ms-162-320w.webp 320w, /images/opt/stihl-ms-162-600w.webp 600w',
  },
};

export function ProductPhotoFrame({
  image,
  productName,
  compact = false,
  priority = false,
  fallbackSrc,
}: ProductPhotoFrameProps) {
  // 0 = primary (optimized picture if available), 1 = fallbackSrc or raw image.src, 2 = local brand fallback
  const [stage, setStage] = useState<0 | 1 | 2>(0);

  useEffect(() => {
    setStage(0);
  }, [image?.src, fallbackSrc]);

  if (!image || !image.src) {
    return (
      <figure
        data-image-state="pending"
        className={`aspect-[4/3] w-full rounded-xl border border-dashed border-[#D6CFC2] bg-[#F4F1E8] flex flex-col items-center justify-center text-center ${
          compact ? 'p-3' : 'p-5'
        }`}
      >
        <div
          className={`rounded-full border border-[#D6CFC2] bg-[#FAFAF7] flex items-center justify-center text-[#57544D] ${
            compact ? 'h-8 w-8 mb-1.5' : 'h-10 w-10 mb-2.5'
          }`}
        >
          <Camera className={compact ? 'h-4 w-4' : 'h-5 w-5'} aria-hidden="true" />
        </div>
        <p className={`font-display font-bold text-[#1C1B18] leading-snug ${compact ? 'text-xs' : 'text-sm'}`}>
          {productName}
        </p>
        <p className="mt-1 text-xs text-[#3D3A34]">
          Foto oficial do anúncio pendente de verificação
        </p>
      </figure>
    );
  }

  const optSet = stage === 0 ? OPT_SRCSETS[image.src] ?? null : null;
  const currentSrc =
    stage === 0
      ? image.src
      : stage === 1
        ? fallbackSrc && fallbackSrc !== image.src
          ? fallbackSrc
          : DEFAULT_LOCAL_FALLBACK
        : DEFAULT_LOCAL_FALLBACK;

  const handleError = () => {
    if (stage === 0) {
      setStage(fallbackSrc && fallbackSrc !== image.src ? 1 : 2);
    } else if (stage === 1) {
      setStage(2);
    }
  };

  const sizes = compact ? '(max-width: 767px) 240px, 280px' : '(max-width: 1023px) 280px, 420px';

  return (
    <figure
      data-image-state={stage === 2 ? 'fallback' : 'loaded'}
      className={`aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#D6CFC2] bg-white flex items-center justify-center ${
        compact ? 'p-2' : 'p-3'
      }`}
    >
      {optSet ? (
        <picture className="h-full w-full flex items-center justify-center">
          <source type="image/avif" srcSet={optSet.avif} sizes={sizes} />
          <source type="image/webp" srcSet={optSet.webp} sizes={sizes} />
          <img
            src={currentSrc}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : undefined}
            referrerPolicy="no-referrer"
            onError={handleError}
            className="h-full w-full object-contain"
          />
        </picture>
      ) : (
        <img
          src={currentSrc}
          alt={stage === 2 ? `Guia do Sítio — ${productName}` : image.alt}
          width={stage === 2 ? 416 : image.width}
          height={stage === 2 ? 416 : image.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : undefined}
          referrerPolicy="no-referrer"
          onError={stage < 2 ? handleError : undefined}
          className={stage === 2 ? 'max-h-24 max-w-24 object-contain opacity-70' : 'h-full w-full object-contain'}
        />
      )}
    </figure>
  );
}

