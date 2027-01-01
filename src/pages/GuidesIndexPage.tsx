import { ArrowRight, BookOpen, Tag } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { GUIDES, type EditorialGuide } from '../data/guides';
import { getCategoryPath, getGuidePath } from '../utils/routing';

interface GuidesIndexPageProps {
  onNavigate: (path: string) => void;
}

function GuideCard({
  guide,
  onNavigate,
}: {
  guide: EditorialGuide;
  onNavigate: (path: string) => void;
}) {
  const href = getGuidePath(guide.slug);
  return (
    <a
      href={href}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(href);
      }}
      className="group flex h-full flex-col gap-2 rounded-2xl border border-[#E6E6DF] bg-white p-5 transition-colors hover:border-[#1E4D2B] no-underline"
    >
      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#C85A17]">
        {guide.kind === 'brand' ? (
          <Tag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        ) : (
          <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        )}
        <span>{guide.kind === 'brand' ? 'Guia de Marca' : 'Guia Técnico'}</span>
      </span>
      <h3 className="font-display text-lg font-bold leading-snug text-[#1C1B18] group-hover:text-[#1E4D2B]">
        {guide.shortTitle}
      </h3>
      <p className="text-sm leading-relaxed text-[#4A4E47] line-clamp-3">
        {guide.metaDescription}
      </p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-bold text-[#1E4D2B]">
        <span>Ler guia</span>
        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </span>
    </a>
  );
}

export function GuidesIndexPage({ onNavigate }: GuidesIndexPageProps) {
  const brandGuides = GUIDES.filter((g) => g.kind === 'brand');
  const techGuides = GUIDES.filter((g) => g.kind === 'tech');

  const brushcutterGuides = techGuides.filter(
    (g) =>
      g.relatedCategorySlugs[0] === 'rocadeiras-a-gasolina' ||
      g.relatedCategorySlugs[0] === 'rocadeiras-a-bateria'
  );
  const otherTechGuides = techGuides.filter((g) => !brushcutterGuides.includes(g));

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <nav
        aria-label="Caminho de navegação"
        className="flex items-center gap-1.5 text-sm text-[#4A4E47]"
      >
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="font-medium text-[#4A4E47] hover:text-[#1E4D2B] hover:underline underline-offset-4 no-underline"
        >
          Início
        </a>
        <span aria-hidden="true">/</span>
        <span className="font-bold text-[#1C1B18]">Guias</span>
      </nav>

      <header className="space-y-3 border-b border-[#E6E6DF] pb-8">
        <p className="text-xs font-bold uppercase tracking-wider text-[#C85A17]">
          Central editorial · {GUIDES.length} guias ativos ({techGuides.length} técnicos ·{' '}
          {brandGuides.length} marcas)
        </p>
        <h1 className="font-display text-[2rem] font-extrabold leading-[1.12] tracking-tight text-[#1C1B18] sm:text-4xl">
          Guias Técnicos e de Marca
        </h1>
        <p className="max-w-3xl text-base leading-[1.65] text-[#4A4E47] sm:text-lg">
          Aprenda a dimensionar, operar e fazer manutenção preventiva nos equipamentos do sítio ou
          chácara com base em manuais oficiais e critérios objetivos — sem notas inventadas.
        </p>
      </header>

      <section aria-labelledby="guias-rocadeiras-heading" className="space-y-5">
        <div className="space-y-1">
          <h2
            id="guias-rocadeiras-heading"
            className="font-display text-2xl font-extrabold text-[#1C1B18]"
          >
            Guias Técnicos — Roçadeiras ({brushcutterGuides.length})
          </h2>
          <p className="text-sm text-[#4A4E47]">
            Escolha de cilindrada, mistura 2T, consumo, segurança, EPI, carretel, lâminas e diagnóstico.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {brushcutterGuides.map((g) => (
            <GuideCard key={g.slug} guide={g} onNavigate={onNavigate} />
          ))}
        </div>
      </section>

      {otherTechGuides.length > 0 && (
        <section aria-labelledby="guias-motosserras-bombas-heading" className="space-y-5">
          <div className="space-y-1">
            <h2
              id="guias-motosserras-bombas-heading"
              className="font-display text-2xl font-extrabold text-[#1C1B18]"
            >
              Guias Técnicos — Motosserras e Bombas ({otherTechGuides.length})
            </h2>
            <p className="text-sm text-[#4A4E47]">
              Critérios práticos para manejo de lenha, poda e captação de água em poços e cisternas.
            </p>
          </div>
          <div
            className={
              otherTechGuides.length <= 2
                ? 'grid max-w-4xl gap-5 sm:grid-cols-2'
                : 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3'
            }
          >
            {otherTechGuides.map((g) => (
              <GuideCard key={g.slug} guide={g} onNavigate={onNavigate} />
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="guias-marcas-heading" className="space-y-5">
        <div className="space-y-1">
          <h2
            id="guias-marcas-heading"
            className="font-display text-2xl font-extrabold text-[#1C1B18]"
          >
            Guias de Marca ({brandGuides.length})
          </h2>
          <p className="text-sm text-[#4A4E47]">
            Panorama documental de cada fabricante com os modelos ativos analisados no portal.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {brandGuides.map((g) => (
            <GuideCard key={g.slug} guide={g} onNavigate={onNavigate} />
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-[#E6E6DF] bg-white p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-[#1C1B18]">
          Navegar pelas {CATEGORIES.length} categorias de equipamentos
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {CATEGORIES.map((cat) => {
            const href = getCategoryPath(cat.slug);
            return (
              <a
                key={cat.slug}
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(href);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E6DF] bg-[#FAFAF7] px-3.5 py-2 text-sm font-semibold text-[#1C1B18] transition-colors hover:border-[#1E4D2B] hover:bg-[#FEF6EE] hover:text-[#1E4D2B] no-underline"
              >
                <span>{cat.name}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
