import { useCallback, useEffect, useState } from 'react';
import { ExternalLink, ShieldCheck, X } from 'lucide-react';
import type { ProductImageMeta } from '../data/catalog';
import { AFFILIATE_LINK_ATTRS, getCleanDisplayName, type AffiliateItem } from '../utils/links';
import { trackOutboundAffiliateClick } from '../utils/tracking';
import { ProductPhotoFrame } from './ProductPhotoFrame';

const SESSION_STORAGE_KEY = 'gds_exit_popup_seen_v1';

function hasSeenPopupInSession(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    return window.sessionStorage.getItem(SESSION_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function markPopupSeenInSession(): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, '1');
  } catch {
    // Ignore storage restriction errors in private contexts
  }
}

interface ExitIntentPopupProps {
  productName: string;
  priceLabel: string;
  collectedAtBr?: string;
  image?: ProductImageMeta;
  offerItem: AffiliateItem;
  pagePath: string;
}

export function ExitIntentPopup({
  productName,
  priceLabel,
  collectedAtBr,
  image,
  offerItem,
  pagePath,
}: ExitIntentPopupProps) {
  const [open, setOpen] = useState(false);

  const openOnce = useCallback(() => {
    if (hasSeenPopupInSession()) return;
    markPopupSeenInSession();
    setOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    markPopupSeenInSession();
    setOpen(false);
  }, []);

  const handleAffiliateClick = useCallback(() => {
    markPopupSeenInSession();
    trackOutboundAffiliateClick({
      pagePath,
      itemId: offerItem.id,
      itemType: offerItem.type,
      category: offerItem.category,
      position: 'exit-intent-popup',
      destination: offerItem.url,
    });
    setOpen(false);
  }, [offerItem, pagePath]);

  useEffect(() => {
    if (typeof window === 'undefined' || hasSeenPopupInSession()) return;

    const handleMouseLeave = (event: MouseEvent) => {
      if (event.clientY <= 0) {
        openOnce();
      }
    };

    let wasHidden = false;
    const handleVisibilityChange = () => {
      if (document.hidden) {
        wasHidden = true;
      } else if (wasHidden) {
        wasHidden = false;
        openOnce();
      }
    };

    let lastScrollY = window.scrollY;
    let maxScrollY = window.scrollY;
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > maxScrollY) {
        maxScrollY = currentY;
      }
      // Mobile intent heuristic: scrolled well past the hero then quickly scrolled back up
      if (
        window.innerWidth < 768 &&
        maxScrollY > 420 &&
        currentY < lastScrollY - 120 &&
        currentY < maxScrollY - 180
      ) {
        openOnce();
      }
      lastScrollY = currentY;
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [openOnce]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, handleClose]);

  if (!open) return null;

  const ariaOfferLabel = `Ver oferta no Mercado Livre: ${getCleanDisplayName(offerItem)} (abre em nova aba)`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-intent-title"
      data-testid="exit-intent-popup"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Backdrop cleanly dismisses modal */}
      <button
        type="button"
        aria-label="Fechar janela de oferta"
        onClick={handleClose}
        className="fixed inset-0 bg-[#1C1B18]/60 backdrop-blur-[2px] cursor-default"
      />

      {/* Modal Card */}
      <div className="relative z-10 w-full max-w-md rounded-2xl border-2 border-[#1E4D2B] bg-[#FAFAF7] p-5 sm:p-6 shadow-2xl space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E4D2B]">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Antes de sair: confira o anúncio ativo</span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Fechar"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D6CFC2] bg-white text-[#1C1B18] transition-colors hover:border-[#1E4D2B] hover:bg-[#FEF6EE] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D2B]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <a
          href={offerItem.url}
          target={AFFILIATE_LINK_ATTRS.target}
          rel={AFFILIATE_LINK_ATTRS.rel}
          onClick={handleAffiliateClick}
          aria-label={ariaOfferLabel}
          className="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D2B] no-underline"
        >
          <div className="mx-auto max-w-[220px]">
            <ProductPhotoFrame image={image} productName={productName} compact />
          </div>
        </a>

        <div className="space-y-1.5 text-center">
          <a
            href={offerItem.url}
            target={AFFILIATE_LINK_ATTRS.target}
            rel={AFFILIATE_LINK_ATTRS.rel}
            onClick={handleAffiliateClick}
            className="block font-display text-lg font-extrabold text-[#1C1B18] leading-snug no-underline hover:text-[#1E4D2B] hover:underline focus-visible:underline underline-offset-4"
          >
            {productName}
          </a>
          <p className="font-display text-xl font-bold text-[#1E4D2B] tabular-nums">
            {priceLabel}
          </p>
          {collectedAtBr && (
            <p className="text-sm text-[#3D3A34]">
              Referência coletada em {collectedAtBr}. Preço e frete podem variar no anúncio.
            </p>
          )}
        </div>

        <div className="space-y-2 pt-1">
          <a
            href={offerItem.url}
            target={AFFILIATE_LINK_ATTRS.target}
            rel={AFFILIATE_LINK_ATTRS.rel}
            onClick={handleAffiliateClick}
            aria-label={ariaOfferLabel}
            className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#C85A17] px-5 py-3 text-base font-bold text-white shadow-sm transition-transform duration-150 hover:bg-[#A64810] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D2B] no-underline"
          >
            <span>Conferir oferta no Mercado Livre</span>
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={handleClose}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl text-sm font-semibold text-[#3D3A34] hover:text-[#1C1B18] hover:bg-[#FEF6EE] transition-colors"
          >
            Continuar lendo a análise
          </button>
        </div>
      </div>
    </div>
  );
}
