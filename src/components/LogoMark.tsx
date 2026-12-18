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
          ? 'h-10 w-[196px] rounded-md bg-[#FAFAF7] px-2'
          : 'h-9 w-[178px]'
      }`}
    >
      <img
        src="/assets/aistudio/guia_do_sitio_logo_377a8b46.jpg"
        alt="Guia do Sítio"
        width={178}
        height={36}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover object-center scale-[1.24] ${
          inverted ? '' : 'brightness-[1.03] contrast-[1.03] mix-blend-multiply'
        }`}
      />
    </span>
  );
}
