import { useState } from 'react';

interface LogoMarkProps {
  inverted?: boolean;
}

export function LogoMark({ inverted = false }: LogoMarkProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0 ${
          inverted ? 'text-[#FAFAF7]' : 'text-[#1E4D2B]'
        }`}
      >
        Guia do Sítio
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden shrink-0 ${
        inverted
          ? 'h-12 w-[172px] rounded-md bg-[#F8F7F2] px-2'
          : 'h-11 w-[156px]'
      }`}
    >
      <picture className="inline-flex items-center justify-center shrink-0">
        <source type="image/avif" srcSet="/images/brand/logo-416w.avif" />
        <source type="image/webp" srcSet="/images/brand/logo-416w.webp" />
        <img
          src="/images/brand/logo-416w.jpg"
          alt="Guia do Sítio"
          width={416}
          height={232}
          loading={inverted ? 'lazy' : 'eager'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-[116px] w-[208px] max-w-none shrink-0 ${
            inverted ? '' : 'brightness-[1.04] contrast-[1.04] mix-blend-multiply'
          }`}
        />
      </picture>
    </span>
  );
}
