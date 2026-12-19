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
    'inline-flex items-center justify-center gap-2 font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D2B] whitespace-nowrap shrink-0';

  const variantStyles = {
    primary:
      'rounded-lg bg-[#C85A17] px-5 py-3 text-sm font-semibold text-white hover:bg-[#A64810] min-h-[48px]',
    secondary:
      'rounded-lg border border-[#1E4D2B] bg-white px-4 py-2.5 text-sm text-[#1E4D2B] hover:bg-[#1E4D2B] hover:text-white min-h-[44px]',
    subtle:
      'text-sm text-[#C85A17] underline decoration-[#C85A17]/40 underline-offset-4 hover:text-[#A64810] hover:decoration-[#A64810] min-h-[44px]',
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
      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    </a>
  );
}
