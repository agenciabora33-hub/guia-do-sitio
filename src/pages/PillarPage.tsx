import { ArrowRight } from 'lucide-react';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { AffiliateLink } from '../components/AffiliateLink';
import { TechnicalSchematic } from '../components/TechnicalSchematic';
import { getGuidesByPillar } from '../data/guides';
import {
  PILLARS,
  getAffiliateItemById,
  getCategoryGeneralLink,
  type PillarId,
} from '../utils/links';
import { getGuidePath } from '../utils/routing';

interface PillarPageProps {
  pillarId: PillarId;
  onNavigate: (path: string) => void;
}

export function PillarPage({ pillarId, onNavigate }: PillarPageProps) {
  const pillar = PILLARS.find((p) => p.id === pillarId)!;
  const guides = getGuidesByPillar(pillarId);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-12 space-y-12">
      {/* Breadcrumb */}
      <nav aria-label="Caminho de navegação" className="text-xs text-[#57544D] flex items-center gap-2">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="hover:text-[#1E4D2B] underline underline-offset-4"
        >
          Início
        </a>
        <span aria-hidden="true">/</span>
        <span className="text-[#1C1B18] font-medium">{pillar.shortTitle}</span>
      </nav>

      {/* Pillar Header */}
      <header className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs font-medium text-[#C85A17]">Pilar editorial · Guia do Sítio</p>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#1C1B18] sm:text-4xl">
            {pillar.title}
          </h1>
          <p className="text-base leading-relaxed text-[#57544D] max-w-2xl">{pillar.description}</p>
        </div>
        <div className="lg:col-span-5">
          <TechnicalSchematic pillar={pillar.id} />
        </div>
      </header>

      <AffiliateDisclosure onNavigate={onNavigate} compact />

      {/* Subcategory Guides */}
      <section aria-labelledby="pillar-guides-heading" className="space-y-6">
        <h2 id="pillar-guides-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
          Guias comparativos deste pilar
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {guides.map((guide) => {
            const guidePath = getGuidePath(guide.category);
            const generalLink = getCategoryGeneralLink(guide.category);

            return (
              <article
                key={guide.category}
                className="flex flex-col justify-between rounded-xl border border-[#E6E2D8] bg-white p-6 space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[#57544D]">
                    <span className="font-medium text-[#1E4D2B]">{guide.shortTitle}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{guide.products.length} modelos analisados</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#1C1B18]">
                    <a
                      href={guidePath}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(guidePath);
                      }}
                      className="hover:text-[#1E4D2B]"
                    >
                      {guide.title}
                    </a>
                  </h3>
                  <p className="text-sm leading-relaxed text-[#57544D]">{guide.directAnswer}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-[#E6E2D8] pt-4">
                  <a
                    href={guidePath}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(guidePath);
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1E4D2B] px-4 py-2 text-sm font-medium text-white hover:bg-[#15381F] whitespace-nowrap min-h-[40px]"
                  >
                    <span>Abrir comparativo completo</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  {generalLink && (
                    <AffiliateLink
                      item={generalLink}
                      label="Catálogo no Mercado Livre"
                      variant="secondary"
                    />
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Consolidated Product List for this Pillar */}
      <section aria-labelledby="pillar-products-heading" className="space-y-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="pillar-products-heading"
              className="font-display text-2xl font-bold text-[#1C1B18]"
            >
              Resumo rápido dos modelos em {pillar.shortTitle}
            </h2>
            <p className="text-sm text-[#57544D]">
              Consulta direta com link para especificação completa e oferta no Mercado Livre.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#E6E2D8] bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E6E2D8] bg-[#FEF6EE] text-xs font-semibold text-[#1C1B18]">
                <th className="px-4 py-3">Equipamento</th>
                <th className="px-4 py-3">Categoria</th>
                <th className="px-4 py-3">Indicação principal</th>
                <th className="px-4 py-3 text-right">Acesso</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6E2D8]">
              {guides.flatMap((guide) =>
                guide.products.map((prod) => {
                  const linkItem = getAffiliateItemById(prod.linkId);
                  if (!linkItem) return null;
                  const guidePath = getGuidePath(guide.category);
                  return (
                    <tr key={prod.linkId} className="hover:bg-[#FAFAF7]">
                      <td className="px-4 py-3.5 font-medium text-[#1C1B18]">
                        {prod.shortName}
                      </td>
                      <td className="px-4 py-3.5 text-[#57544D]">
                        <a
                          href={guidePath}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(guidePath);
                          }}
                          className="hover:text-[#1E4D2B] underline underline-offset-4"
                        >
                          {guide.shortTitle}
                        </a>
                      </td>
                      <td className="px-4 py-3.5 text-[#57544D] max-w-md">{prod.idealProfile}</td>
                      <td className="px-4 py-3.5 text-right">
                        <AffiliateLink
                          item={linkItem}
                          label="Ver no Mercado Livre"
                          variant="subtle"
                        />
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
