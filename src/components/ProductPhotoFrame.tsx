import { useState } from 'react';
import { Camera } from 'lucide-react';
import type { ProductImageMeta } from '../data/catalog';

interface ProductPhotoFrameProps {
  image?: ProductImageMeta;
  productName: string;
  compact?: boolean;
  priority?: boolean;
}

export function ProductPhotoFrame({
  image,
  productName,
  compact = false,
  priority = false,
}: ProductPhotoFrameProps) {
  const [imageError, setImageError] = useState(false);

  if (!image || imageError) {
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

  const optSet =
    image.src === '/images/produtos/rocadeira-2t-aparador-motopoda-yosaka-63cc.webp'
      ? {
          avif: '/images/opt/yosaka-63cc-320w.avif 320w, /images/opt/yosaka-63cc-600w.avif 600w',
          webp: '/images/opt/yosaka-63cc-320w.webp 320w, /images/opt/yosaka-63cc-600w.webp 600w',
        }
      : image.src === '/images/produtos/rocadeira-nakasaki-2t-78cc-3-8hp-profissional-gasolina.webp'
        ? {
            avif: '/images/opt/nakasaki-78cc-320w.avif 320w, /images/opt/nakasaki-78cc-600w.avif 600w',
            webp: '/images/opt/nakasaki-78cc-320w.webp 320w, /images/opt/nakasaki-78cc-600w.webp 600w',
          }
        : image.src === '/images/produtos/rocadeira-gasolina-52cc-4-em-1-mestri-m-402.webp'
          ? {
              avif: '/images/opt/mestri-m402-320w.avif 320w, /images/opt/mestri-m402-600w.avif 600w',
              webp: '/images/opt/mestri-m402-320w.webp 320w, /images/opt/mestri-m402-600w.webp 600w',
            }
          : image.src === '/images/produtos/rocadeira-fortg-fg9130-43cc-semi-profissional-2t.webp'
            ? {
                avif: '/images/opt/fortg-fg9130-320w.avif 320w, /images/opt/fortg-fg9130-600w.avif 600w',
                webp: '/images/opt/fortg-fg9130-320w.webp 320w, /images/opt/fortg-fg9130-600w.webp 600w',
              }
            : image.src === '/images/produtos/rocadeira-lateral-4-em-1-52cc-the-black-tools.webp'
              ? {
                  avif: '/images/opt/the-black-tools-52cc-320w.avif 320w, /images/opt/the-black-tools-52cc-600w.avif 600w',
                  webp: '/images/opt/the-black-tools-52cc-320w.webp 320w, /images/opt/the-black-tools-52cc-600w.webp 600w',
                }
              : image.src === '/images/produtos/motosserra-a-gasolina-stihl-ms-162.webp'
                ? {
                    avif: '/images/opt/stihl-ms-162-320w.avif 320w, /images/opt/stihl-ms-162-600w.avif 600w',
                    webp: '/images/opt/stihl-ms-162-320w.webp 320w, /images/opt/stihl-ms-162-600w.webp 600w',
                  }
                : null;
  const sizes = compact ? '(max-width: 767px) 240px, 280px' : '(max-width: 1023px) 280px, 420px';

  return (
    <figure
      className={`aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#D6CFC2] bg-white flex items-center justify-center ${
        compact ? 'p-2' : 'p-3'
      }`}
    >
      {optSet ? (
        <picture className="h-full w-full flex items-center justify-center">
          <source type="image/avif" srcSet={optSet.avif} sizes={sizes} />
          <source type="image/webp" srcSet={optSet.webp} sizes={sizes} />
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : undefined}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-contain"
          />
        </picture>
      ) : (
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : undefined}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="h-full w-full object-contain"
        />
      )}
    </figure>
  );
}
