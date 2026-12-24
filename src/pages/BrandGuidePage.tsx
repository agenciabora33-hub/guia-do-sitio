import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { AffiliateLink } from '../components/AffiliateLink';
import { AuthorByline, AuthorSignatureCard } from '../components/AuthorSignature';
import { HelpfulFeedback } from '../components/HelpfulFeedback';
import { MobileGuideBar } from '../components/MobileGuideBar';
import { ProductPhotoFrame } from '../components/ProductPhotoFrame';
import { getArticleByLinkId } from '../data/articles';
import { UNIQUE_PRODUCTS } from '../data/catalog';
import { HOME_LANDING_PAGES } from '../data/homeSummary';
import { BRAND_GUIDE_BY_SLUG } from '../data/techAndBrandGuides';
import { CATEGORY_LABELS, getAffiliateItemById } from '../utils/links';
import { getArticlePath, getGuidePath } from '../utils/routing';

interface BrandGuidePageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function BrandGuidePage({ slug, onNavigate }: BrandGuidePageProps) {
  const brandGuide = BRAND_GUIDE_BY_SLUG.get(slug);
  if (!brandGuide) return null;

  const pagePath = `/guias/${brandGuide.slug}/`;
  const brandProducts = UNIQUE_PRODUCTS.filter((p) =>
    brandGuide.matchBrands.some((mb) => mb.toLowerCase() === p.brand.toLowerCase())
  );

  return (
    <>
      <article className="mx-auto max-w-[1080px] min-w-0 px-4 py-8 sm:px-6 lg:py-10 space-y-9 pb-24 lg:pb-12">
      <div className="space-y-2">
        <nav
          aria-label="Caminho de navegação"
          className="flex flex-wrap items-center gap-1.5 text-sm text-[#3D3A34]"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="font-medium hover:text-[#1E4D2B] no-underline hover:underline underline-offset-4"
          >
            Início
          </a>
          <span aria-hidden="true">/</span>
          <a
            href="/links/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/links/');
            }}
            className="font-medium hover:text-[#1E4D2B] no-underline hover:underline underline-offset-4"
          >
            Catálogo
          </a>
          <span aria-hidden="true">/</span>
          <span className="font-bold text-[#1C1B18]">{brandGuide.shortTitle}</span>
        </nav>

        <AuthorByline
          publishedAtBr="24/12/2026"
          updatedAtBr="24/12/2026"
          onNavigate={onNavigate}
          extraLabel={`${brandProducts.length} modelos catalogados`}
        />
      </div>

      <header className="space-y-4 border-b border-[#D6CFC2] pb-7">
        <span className="inline-flex items-center gap-1.5 rounded bg-[#FEF6EE] border border-[#D6CFC2] px-2.5 py-1 text-xs font-bold text-[#1E4D2B]">
          <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Índice editorial por marca</span>
        </span>
        <h1 className="font-display text-[2rem] font-extrabold tracking-tight text-[#1C1B18] sm:text-4xl leading-[1.12]">
          {brandGuide.title}
        </h1>
        <p className="max-w-3xl text-base leading-[1.65] text-[#3D3A34]">{brandGuide.summary}</p>
        <div className="flex flex-wrap gap-2 pt-1">
          {brandGuide.focusAreas.map((area) => (
            <span
              key={area}
              className="rounded-lg border border-[#D6CFC2] bg-white px-3 py-1 text-sm font-medium text-[#1C1B18]"
            >
              {area}
            </span>
          ))}
        </div>
      </header>

      <AffiliateDisclosure onNavigate={onNavigate} compact />

      <section aria-labelledby="brand-models-heading" className="space-y-4">
        <h2 id="brand-models-heading" className="font-display text-2xl font-extrabold text-[#1C1B18]">
          Modelos {brandGuide.brandName} presentes no catálogo ({brandProducts.length})
        </h2>

        <div className="grid gap-4 md:grid-cols-2">
          {brandProducts.map((product) => {
            const offerItem = getAffiliateItemById(product.primaryOfferId);
            const article = getArticleByLinkId(product.primaryOfferId);
            const landing = HOME_LANDING_PAGES.find((lp) => lp.offerId === product.primaryOfferId);
            const detailPath = article
              ? getArticlePath(article.slug)
              : landing
                ? landing.path
                : getGuidePath(product.category);

            return (
              <div
                key={product.id}
                className="rounded-xl border border-[#D6CFC2] bg-white p-5 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-24 shrink-0">
                    <ProductPhotoFrame
                      image={product.image}
                      productName={product.confirmedDisplayName}
                      compact
                    />
                  </div>
                  <div className="min-w-0 space-y-1.5">
                    <span className="inline-block rounded bg-[#FEF6EE] border border-[#D6CFC2] px-2 py-0.5 text-xs font-bold text-[#1E4D2B]">
                      {CATEGORY_LABELS[product.category]}
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#1C1B18] leading-snug">
                      {product.confirmedDisplayName}
                    </h3>
                    <p className="text-sm text-[#3D3A34] leading-[1.55]">
                      {product.ruralUsefulness}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 border-t border-[#D6CFC2]/70 pt-3">
                  <p className="text-sm font-semibold text-[#1E4D2B] tabular-nums">
                    {product.priceInfo
                      ? `Referência: ${product.priceInfo.formattedRange} (coleta em ${product.priceInfo.collectedAtBr})`
                      : 'Preço sob consulta diretamente no anúncio'}
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {offerItem && (
                      <AffiliateLink
                        item={offerItem}
                        label="Ver oferta no Mercado Livre"
                        variant="primary"
                        className="w-full sm:w-auto"
                        pagePath={pagePath}
                        trackingPosition={`brand-${brandGuide.slug}`}
                      />
                    )}
                    <a
                      href={detailPath}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(detailPath);
                      }}
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-xl border-2 border-[#1E4D2B] bg-white px-4 py-2.5 text-sm font-bold text-[#1E4D2B] hover:bg-[#FEF6EE] min-h-[44px] no-underline"
                    >
                      <span>{article || landing ? 'Ver análise' : 'Ver guia da categoria'}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-xl border-2 border-[#1E4D2B] bg-white p-5 sm:p-6 shadow-sm space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1E4D2B]">
          O que conferir ao comprar equipamentos {brandGuide.brandName}
        </h2>
        <ul className="space-y-2 text-base leading-[1.6] text-[#1C1B18]">
          {brandGuide.buyingChecklist.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-[#1E4D2B]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

        <HelpfulFeedback pagePath={pagePath} />
        <AuthorSignatureCard updatedAtBr="24/12/2026" onNavigate={onNavigate} />
        <AffiliateDisclosure onNavigate={onNavigate} compact />
      </article>

      <MobileGuideBar
        itemCount={brandProducts.length}
        itemsTargetHref="#brand-models-heading"
        indexItems={[
          { label: `Modelos ${brandGuide.brandName} (${brandProducts.length})`, href: '#brand-models-heading' },
        ]}
        onNavigate={onNavigate}
      />
    </>
  );
}
