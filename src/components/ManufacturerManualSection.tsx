import { BookOpen, ExternalLink, ShieldAlert } from 'lucide-react';
import type { ManufacturerManualMeta } from '../data/catalog';

interface ManufacturerManualSectionProps {
  manual?: ManufacturerManualMeta;
  productName: string;
}

export function ManufacturerManualSection({ manual, productName }: ManufacturerManualSectionProps) {
  return (
    <section
      aria-labelledby="manufacturer-manual-heading"
      className="mx-auto max-w-[900px] rounded-xl border border-[#D6CFC2] bg-white p-5 sm:p-6 shadow-sm space-y-4"
    >
      <div className="flex items-start gap-2.5">
        <BookOpen className="h-6 w-6 shrink-0 mt-0.5 text-[#1E4D2B]" aria-hidden="true" />
        <div className="space-y-1">
          <h2
            id="manufacturer-manual-heading"
            className="font-display text-xl sm:text-2xl font-bold text-[#1C1B18] leading-snug"
          >
            Manual vs Anúncio: leitura do documento do fabricante
          </h2>
          <p className="text-sm text-[#3D3A34]">
            Informações técnicas extraídas do documento oficial do produto ({productName}), separadas
            do texto comercial da página de vendas.
          </p>
        </div>
      </div>

      {manual ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-[#1E4D2B]">Fonte: {manual.sourceLabel}</p>
            {manual.officialUrl && (
              <a
                href={manual.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E4D2B] bg-[#FEF6EE] px-3 py-1.5 text-xs font-bold text-[#1E4D2B] hover:bg-[#1E4D2B] hover:text-white transition-colors no-underline"
              >
                <span>Abrir manual oficial</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            )}
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {manual.capacities && manual.capacities.length > 0 && (
              <div className="rounded-xl border border-[#D6CFC2] bg-[#FAFAF7] p-4 space-y-2">
                <h3 className="font-display text-base font-bold text-[#1C1B18]">Capacidades reais</h3>
                <ul className="space-y-1.5 text-sm leading-[1.6] text-[#3D3A34] list-disc pl-4">
                  {manual.capacities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
            {manual.initialUseAndMaintenance && manual.initialUseAndMaintenance.length > 0 && (
              <div className="rounded-xl border border-[#D6CFC2] bg-[#FAFAF7] p-4 space-y-2">
                <h3 className="font-display text-base font-bold text-[#1C1B18]">
                  Uso inicial e manutenção
                </h3>
                <ul className="space-y-1.5 text-sm leading-[1.6] text-[#3D3A34] list-disc pl-4">
                  {manual.initialUseAndMaintenance.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
            {manual.safetyAndPpe && manual.safetyAndPpe.length > 0 && (
              <div className="rounded-xl border border-[#D6CFC2] bg-[#FEF6EE] p-4 space-y-2">
                <h3 className="font-display text-base font-bold text-[#C85A17]">
                  Segurança e EPIs
                </h3>
                <ul className="space-y-1.5 text-sm leading-[1.6] text-[#3D3A34] list-disc pl-4">
                  {manual.safetyAndPpe.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-[#D6CFC2] bg-[#FEF6EE] p-4 sm:p-5 space-y-2.5 text-sm leading-[1.6] text-[#1C1B18]">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5 text-[#C85A17]" aria-hidden="true" />
            <p>
              <strong>Manual oficial ainda não anexado:</strong> esta seção aguarda a inclusão do
              manual oficial do fabricante verificado para este modelo. Não estimamos nem
              inventamos capacidades, proporções ou parâmetros técnicos fora da documentação real.
            </p>
          </div>
          <p className="text-[#3D3A34]">
            Orientação geral de segurança: antes do primeiro uso, leia integralmente o manual
            impresso enviado na caixa (capacidades de reservatório, amaciamento, intervalo de
            manutenção preventiva e limitações de uso) e utilize os equipamentos de proteção
            individual adequados à operação.
          </p>
        </div>
      )}
    </section>
  );
}
