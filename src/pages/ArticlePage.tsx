import { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { AffiliateLink } from '../components/AffiliateLink';
import { ARTICLES_BY_SLUG, getArticleByLinkId } from '../data/articles';
import { GUIDES_BY_CATEGORY } from '../data/guides';
import {
  CATEGORY_LABELS,
  PILLARS,
  getAffiliateItemById,
  getCategoryGeneralLink,
} from '../utils/links';
import { getArticlePath, getGuidePath } from '../utils/routing';
import { YosakaMotopodaArticlePage } from './YosakaMotopodaArticlePage';

interface ArticlePageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function ArticlePage({ slug, onNavigate }: ArticlePageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  if (slug === 'rocadeira-2t-aparador-motopoda') {
    return <YosakaMotopodaArticlePage onNavigate={onNavigate} />;
  }

  const article = ARTICLES_BY_SLUG[slug];

  if (!article) return null;

  const pillar = PILLARS.find((p) => p.id === article.pillar)!;
  const guide = GUIDES_BY_CATEGORY[article.category];
  const guidePath = getGuidePath(article.category);
  const productItem = getAffiliateItemById(article.linkId);
  const generalCategoryLink = getCategoryGeneralLink(article.category);
  const currentGuideProduct = guide.products.find((p) => p.linkId === article.linkId);
  const alternativeProducts = guide.products
    .filter((p) => p.linkId !== article.linkId)
    .slice(0, 3);

  return (
    <article className="mx-auto max-w-5xl min-w-0 px-4 py-10 sm:px-6 lg:py-12 space-y-12">
      {/* Breadcrumb */}
      <nav
        aria-label="Caminho de navegação"
        className="text-xs text-[#57544D] flex flex-wrap items-center gap-2"
      >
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
        <a
          href={pillar.path}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(pillar.path);
          }}
          className="hover:text-[#1E4D2B] underline underline-offset-4"
        >
          {pillar.shortTitle}
        </a>
        <span aria-hidden="true">/</span>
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
        <span aria-hidden="true">/</span>
        <span className="text-[#1C1B18] font-medium">{article.shortTitle}</span>
      </nav>

      {/* Editorial Header */}
      <header className="space-y-4 border-b border-[#E6E2D8] pb-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#57544D]">
          <span className="font-semibold text-[#1E4D2B]">{CATEGORY_LABELS[article.category]}</span>
          <span aria-hidden="true">·</span>
          <span>
            Por{' '}
            <a
              href="/sobre/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/sobre/');
              }}
              className="underline underline-offset-4 hover:text-[#1C1B18]"
            >
              Cláudio Ribeiro
            </a>
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">Atualizado em {article.updatedAt}</span>
        </div>

        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#1C1B18] sm:text-4xl">
          {article.title}
        </h1>

        <p className="max-w-3xl text-base leading-relaxed text-[#57544D]">
          {article.metaDescription}
        </p>
      </header>

      {/* Direct Answer & Primary CTA + Discrete Fallback */}
      <section
        aria-labelledby="article-verdict-heading"
        className="rounded-xl border border-[#E6E2D8] bg-[#FEF6EE] p-6 space-y-5"
      >
        <div className="space-y-3">
          <h2 id="article-verdict-heading" className="font-display text-lg font-bold text-[#1E4D2B]">
            Resposta direta para decisão de compra
          </h2>
          <p className="text-base leading-relaxed text-[#1C1B18]">{article.directAnswer}</p>
        </div>

        {productItem && (
          <div className="border-t border-[#E6E2D8] pt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#57544D]">Oferta catalogada no Mercado Livre</p>
              <p className="font-display text-sm font-bold text-[#1C1B18]">{productItem.name}</p>
            </div>
            <AffiliateLink
              item={productItem}
              label="Consultar preço e estoque no Mercado Livre"
              variant="primary"
            />
          </div>
        )}

        {generalCategoryLink && (
          <p className="text-xs text-[#57544D] border-t border-[#E6E2D8] pt-3">
            Caso o anúncio específico esteja pausado ou sem estoque, consulte como alternativa a{' '}
            <AffiliateLink
              item={generalCategoryLink}
              label={`seleção geral de ${CATEGORY_LABELS[article.category].toLowerCase()}`}
              variant="subtle"
              className="text-xs"
            />
            .
          </p>
        )}
      </section>

      <AffiliateDisclosure onNavigate={onNavigate} compact />

      {/* Declared Specs */}
      <section aria-labelledby="declared-specs-heading" className="space-y-4">
        <div>
          <h2
            id="declared-specs-heading"
            className="font-display text-2xl font-bold text-[#1C1B18]"
          >
            Especificações técnicas declaradas
          </h2>
          <p className="mt-1 text-sm text-[#57544D]">
            Dados conforme ficha do fabricante e descrição oficial do anúncio — sem estimativas ou
            testes simulados.
          </p>
        </div>

        <dl className="grid gap-4 sm:grid-cols-2 rounded-xl border border-[#E6E2D8] bg-white p-6">
          {article.declaredSpecs.map((spec) => (
            <div key={spec.label} className="border-b border-[#E6E2D8] pb-3 last:border-b-0 sm:last:pb-3">
              <dt className="text-xs font-medium text-[#57544D]">{spec.label}</dt>
              <dd className="mt-1 font-display text-base font-bold text-[#1C1B18] tabular-nums">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Scenarios: When to buy vs When to avoid */}
      <section aria-labelledby="article-fit-heading" className="space-y-4">
        <h2 id="article-fit-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
          Aplicação prática no sítio ou chácara
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-[#E6E2D8] bg-white p-6 space-y-3">
            <h3 className="font-display text-lg font-bold text-[#1E4D2B]">
              Quando este modelo faz sentido
            </h3>
            <ul className="space-y-2.5 text-sm leading-relaxed text-[#3D3A34] list-disc pl-5">
              {article.idealScenarios.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#E6E2D8] bg-white p-6 space-y-3">
            <h3 className="font-display text-lg font-bold text-[#C85A17]">
              Quando optar por outra faixa ou tipo
            </h3>
            <ul className="space-y-2.5 text-sm leading-relaxed text-[#3D3A34] list-disc pl-5">
              {article.avoidScenarios.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Buyer Insights + Attention Alert */}
      <section aria-labelledby="buyer-insights-heading" className="space-y-4">
        <h2
          id="buyer-insights-heading"
          className="font-display text-2xl font-bold text-[#1C1B18]"
        >
          O que observar antes e depois da entrega
        </h2>

        <div className="rounded-xl border border-[#E6E2D8] bg-white p-6 space-y-4">
          <ul className="space-y-3 text-sm leading-relaxed text-[#3D3A34] list-disc pl-5">
            {article.buyerInsights.map((insight) => (
              <li key={insight}>{insight}</li>
            ))}
          </ul>

          <div className="rounded-lg border border-[#E6E2D8] bg-[#FEF6EE] px-4 py-3 text-sm leading-relaxed text-[#3D3A34]">
            <strong className="font-semibold text-[#C85A17]">Ponto de atenção principal:</strong>{' '}
            {article.attentionPoint}
          </div>
        </div>
      </section>

      {/* Comparison with sibling models in the same category */}
      {alternativeProducts.length > 0 && (
        <section aria-labelledby="alternatives-heading" className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="alternatives-heading"
                className="font-display text-2xl font-bold text-[#1C1B18]"
              >
                Alternativas na mesma categoria para comparar
              </h2>
              <p className="text-sm text-[#57544D]">
                Veja como este equipamento se posiciona frente a outros modelos do guia de{' '}
                {guide.shortTitle.toLowerCase()}.
              </p>
            </div>
            <a
              href={guidePath}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(guidePath);
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E4D2B] hover:text-[#C85A17] underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>Abrir guia completo ({guide.products.length} modelos)</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#E6E2D8] bg-white">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E6E2D8] bg-[#FEF6EE] text-xs font-semibold text-[#1C1B18]">
                  <th className="px-4 py-3">Modelo</th>
                  {guide.tableColumns.slice(0, 2).map((col) => (
                    <th key={col.key} className="px-4 py-3">
                      {col.label}
                    </th>
                  ))}
                  <th className="px-4 py-3">Indicação</th>
                  <th className="px-4 py-3 text-right">Acesso</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E2D8]">
                {currentGuideProduct && productItem && (
                  <tr className="bg-[#FEF6EE]/50">
                    <td className="px-4 py-3.5 font-bold text-[#1E4D2B]">
                      {currentGuideProduct.shortName} (este artigo)
                    </td>
                    {guide.tableColumns.slice(0, 2).map((col) => (
                      <td key={col.key} className="px-4 py-3.5 text-[#1C1B18] tabular-nums">
                        {currentGuideProduct.declaredSpecs[col.key]}
                      </td>
                    ))}
                    <td className="px-4 py-3.5 text-[#3D3A34] max-w-xs">
                      {currentGuideProduct.idealProfile}
                    </td>
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      <AffiliateLink item={productItem} label="Ver oferta" variant="primary" />
                    </td>
                  </tr>
                )}
                {alternativeProducts.map((alt) => {
                  const altLink = getAffiliateItemById(alt.linkId);
                  if (!altLink) return null;
                  const altArticle = getArticleByLinkId(alt.linkId);
                  return (
                    <tr key={alt.linkId} className="hover:bg-[#FAFAF7]">
                      <td className="px-4 py-3.5 font-semibold text-[#1C1B18]">
                        {altArticle ? (
                          <a
                            href={getArticlePath(altArticle.slug)}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(getArticlePath(altArticle.slug));
                            }}
                            className="text-[#1E4D2B] hover:text-[#C85A17] underline underline-offset-4"
                          >
                            {alt.shortName}
                          </a>
                        ) : (
                          alt.shortName
                        )}
                      </td>
                      {guide.tableColumns.slice(0, 2).map((col) => (
                        <td key={col.key} className="px-4 py-3.5 text-[#57544D] tabular-nums">
                          {alt.declaredSpecs[col.key]}
                        </td>
                      ))}
                      <td className="px-4 py-3.5 text-[#57544D] max-w-xs">{alt.idealProfile}</td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <AffiliateLink item={altLink} label="Ver oferta" variant="secondary" />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* FAQs */}
      {article.faqs.length > 0 && (
        <section aria-labelledby="article-faq-heading" className="space-y-4">
          <h2 id="article-faq-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
            Dúvidas comuns sobre {article.shortTitle}
          </h2>
          <div className="divide-y divide-[#E6E2D8] rounded-xl border border-[#E6E2D8] bg-white">
            {article.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-[#1C1B18] hover:bg-[#FAFAF7] min-h-[48px]"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 shrink-0 text-[#1E4D2B]" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4 shrink-0 text-[#57544D]" aria-hidden="true" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm leading-relaxed text-[#3D3A34]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Author Attribution & Bottom Navigation */}
      <footer className="rounded-xl border border-[#E6E2D8] bg-[#FEF6EE] p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1 max-w-xl">
          <p className="text-xs font-semibold text-[#1E4D2B]">Assinatura editorial</p>
          <p className="text-sm leading-relaxed text-[#3D3A34]">
            Análise técnica assinada por <strong className="text-[#1C1B18]">Cláudio Ribeiro</strong>{' '}
            (jornalista, publicitário, criador de conteúdo autônomo e integrante da equipe editorial
            do Guia do Sítio), sem simulação de ensaios físicos.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href={guidePath}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(guidePath);
            }}
            className="inline-flex items-center justify-center rounded-lg border border-[#1E4D2B] bg-white px-4 py-2 text-sm font-medium text-[#1E4D2B] hover:bg-[#1E4D2B] hover:text-white whitespace-nowrap min-h-[40px]"
          >
            Ver guia comparativo
          </a>
          <a
            href="/como-avaliamos/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/como-avaliamos/');
            }}
            className="inline-flex items-center justify-center rounded-lg bg-[#1E4D2B] px-4 py-2 text-sm font-medium text-white hover:bg-[#15381F] whitespace-nowrap min-h-[40px]"
          >
            Como avaliamos
          </a>
        </div>
      </footer>
    </article>
  );
}
