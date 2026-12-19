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
        <p className="mt-1 text-[11px] text-[#57544D]">
          Foto oficial do anúncio pendente de verificação
        </p>
      </figure>
    );
  }

  return (
    <figure
      className={`aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#E6E2D8] bg-white flex items-center justify-center ${
        compact ? 'p-2' : 'p-3'
      }`}
    >
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
        className="h-full w-full object-contain"
      />
    </figure>
  );
}
