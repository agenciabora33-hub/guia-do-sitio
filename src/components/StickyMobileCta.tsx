import { ExternalLink } from 'lucide-react';
import { AFFILIATE_LINK_ATTRS, getCleanDisplayName, type AffiliateItem } from '../utils/links';
import { trackOutboundAffiliateClick } from '../utils/tracking';

interface StickyMobileCtaProps {
  visible: boolean;
  shortTitle: string;
  priceLabel: string;
  offerItem: AffiliateItem;
  pagePath: string;
}

export function StickyMobileCta({
  visible,
  shortTitle,
  priceLabel,
  offerItem,
  pagePath,
}: StickyMobileCtaProps) {
  if (!visible) return null;

  const handleClick = () => {
    trackOutboundAffiliateClick({
      pagePath,
      itemId: offerItem.id,
      itemType: offerItem.type,
      category: offerItem.category,
      position: 'article-sticky-mobile',
      destination: offerItem.url,
    });
  };

  return (
    <div
      data-testid="sticky-mobile-cta"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D6CFC2] bg-[#FAFAF7]/98 px-3.5 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(28,27,24,0.08)] backdrop-blur-sm md:hidden"
    >
      <div className="mx-auto flex min-h-[52px] max-w-lg items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-sm font-bold text-[#1C1B18] leading-tight">
            {shortTitle}
          </p>
          <p className="truncate text-sm font-semibold text-[#1E4D2B] tabular-nums leading-tight mt-0.5">
            {priceLabel}
          </p>
        </div>

        <a
          href={offerItem.url}
          target={AFFILIATE_LINK_ATTRS.target}
          rel={AFFILIATE_LINK_ATTRS.rel}
          onClick={handleClick}
          aria-label={`Ver oferta no Mercado Livre: ${getCleanDisplayName(offerItem)} (abre em nova aba)`}
          className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#C85A17] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-transform duration-150 hover:bg-[#A64810] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D2B] no-underline whitespace-nowrap"
        >
          <span>Ver oferta</span>
          <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
