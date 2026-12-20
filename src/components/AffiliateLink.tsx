import { ExternalLink } from 'lucide-react';
import {
  AFFILIATE_LINK_ATTRS,
  getCleanDisplayName,
  type AffiliateItem,
} from '../utils/links';
import { trackOutboundAffiliateClick } from '../utils/tracking';

interface AffiliateLinkProps {
  item: AffiliateItem;
  label?: string;
  variant?: 'primary' | 'secondary' | 'subtle';
  className?: string;
  pagePath?: string;
  trackingPosition?: string;
}

export function AffiliateLink({
  item,
  label,
  variant = 'primary',
  className = '',
  pagePath,
  trackingPosition = 'inline',
}: AffiliateLinkProps) {
  const text =
    label ??
    (item.type === 'category'
      ? 'Ver opções no Mercado Livre'
      : 'Ver oferta no Mercado Livre');

  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-bold text-center transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D2B] whitespace-normal sm:whitespace-nowrap shrink-0 no-underline';

  const variantStyles = {
    primary:
      'rounded-xl bg-[#C85A17] px-5 py-3 text-base font-bold text-white shadow-sm hover:bg-[#A64810] min-h-[52px]',
    secondary:
      'rounded-xl border-2 border-[#1E4D2B] bg-white px-4 py-3 text-base sm:text-sm font-bold text-[#1E4D2B] shadow-sm hover:bg-[#1E4D2B] hover:text-white min-h-[48px]',
    subtle:
      'text-base sm:text-sm font-semibold text-[#C85A17] no-underline hover:underline focus-visible:underline underline-offset-4 hover:text-[#A64810] min-h-[44px]',
  }[variant];

  const handleClick = () => {
    const resolvedPath =
      pagePath ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
    trackOutboundAffiliateClick({
      pagePath: resolvedPath,
      itemId: item.id,
      itemType: item.type,
      category: item.category,
      position: trackingPosition,
      destination: item.url,
    });
  };

  return (
    <a
      href={item.url}
      target={AFFILIATE_LINK_ATTRS.target}
      rel={AFFILIATE_LINK_ATTRS.rel}
      onClick={handleClick}
      aria-label={`${text}: ${getCleanDisplayName(item)} (abre em nova aba no Mercado Livre)`}
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      <span>{text}</span>
      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
    </a>
  );
}
