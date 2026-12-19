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
      <img
        src="/assets/aistudio/guia_do_sitio_logo_377a8b46.jpg"
        alt="Guia do Sítio"
        width={1376}
        height={768}
        decoding="sync"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-[116px] w-[208px] max-w-none shrink-0 ${
          inverted ? '' : 'brightness-[1.04] contrast-[1.04] mix-blend-multiply'
        }`}
      />
    </span>
  );
}
