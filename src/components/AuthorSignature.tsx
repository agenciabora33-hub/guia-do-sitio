import { formatIsoToBrazilianDate } from '../utils/links';

interface AuthorBylineProps {
  publishedAtBr?: string;
  updatedAtBr: string;
  onNavigate: (path: string) => void;
  extraLabel?: string;
  hideDates?: boolean;
}

export function AuthorByline({
  publishedAtBr,
  updatedAtBr,
  onNavigate,
  extraLabel,
  hideDates = false,
}: AuthorBylineProps) {
  const displayUpdated = formatIsoToBrazilianDate(updatedAtBr);
  const displayPublished = publishedAtBr ? formatIsoToBrazilianDate(publishedAtBr) : null;

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#3D3A34]">
      <span>
        Por{' '}
        <a
          href="/sobre/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/sobre/');
          }}
          className="font-semibold text-[#1C1B18] no-underline hover:underline focus-visible:underline underline-offset-4 hover:text-[#1E4D2B]"
        >
          Cláudio Ribeiro
        </a>
      </span>
      {!hideDates && (
        <>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">Atualizado em {displayUpdated}</span>
          {displayPublished && displayPublished !== displayUpdated && (
            <>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <span className="hidden sm:inline tabular-nums">Publicado em {displayPublished}</span>
            </>
          )}
        </>
      )}
      {extraLabel && (
        <>
          <span aria-hidden="true">·</span>
          <span className="font-semibold text-[#1E4D2B]">{extraLabel}</span>
        </>
      )}
    </div>
  );
}

interface AuthorSignatureCardProps {
  updatedAtBr: string;
  onNavigate: (path: string) => void;
}

export function AuthorSignatureCard({ updatedAtBr, onNavigate }: AuthorSignatureCardProps) {
  const displayUpdated = formatIsoToBrazilianDate(updatedAtBr);

  return (
    <section
      aria-label="Assinatura do autor"
      className="rounded-xl border border-[#D6CFC2] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center gap-4"
    >
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#1E4D2B]/30 bg-[#1E4D2B] font-display text-lg font-extrabold text-white shadow-xs">
        CR
      </div>
      <div className="space-y-1.5 min-w-0">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#3D3A34]">
          <span className="font-bold text-[#1E4D2B]">Assinatura editorial</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">Revisão registrada em {displayUpdated}</span>
        </div>
        <p className="text-[15px] leading-[1.6] text-[#1C1B18]">
          <strong className="font-bold text-[#1C1B18]">Cláudio Ribeiro</strong> — jornalista,
          publicitário, criador de conteúdo autônomo e integrante da equipe editorial do Guia do
          Sítio.{' '}
          <a
            href="/sobre/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/sobre/');
            }}
            className="font-bold text-[#C85A17] no-underline hover:underline focus-visible:underline underline-offset-4 hover:text-[#A64810]"
          >
            Perfil editorial completo
          </a>
        </p>
      </div>
    </section>
  );
}
