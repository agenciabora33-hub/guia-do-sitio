import { ArrowRight, FileText } from 'lucide-react';
import type { Product } from '../data/catalog';
import { getProductPath } from '../utils/routing';

interface ProductCardProps {
  product: Product;
  onNavigate: (path: string) => void;
}

export function ProductCard({ product, onNavigate }: ProductCardProps) {
  const href = getProductPath(product.slug);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#E6E6DF] bg-white transition-colors hover:border-[#1E4D2B]/50">
      <a
        href={href}
        onClick={(e) => {
          e.preventDefault();
          onNavigate(href);
        }}
        className="block bg-white p-4 pb-2 no-underline"
      >
        <div className="flex h-44 w-full items-center justify-center rounded-xl bg-white">
          <img
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full rounded-xl object-contain"
          />
        </div>
      </a>

      <div className="flex flex-1 flex-col gap-2.5 p-5 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A4E47]">
          <span className="font-semibold uppercase tracking-wide text-[#1E4D2B]">
            {product.brand}
          </span>
          {product.manualUrl && (
            <span className="inline-flex items-center gap-1 text-[#1E4D2B]">
              <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Manual oficial</span>
            </span>
          )}
        </div>

        <h3 className="font-display text-base font-bold leading-snug text-[#1C1B18]">
          <a
            href={href}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(href);
            }}
            className="text-[#1C1B18] no-underline hover:text-[#1E4D2B]"
          >
            {product.name}
          </a>
        </h3>

        <p className="text-sm leading-relaxed text-[#4A4E47] line-clamp-3">
          {product.summaryAnswer}
        </p>

        <div className="mt-auto space-y-3 border-t border-[#F2F2EC] pt-3">
          <p className="tabular-nums text-sm text-[#1C1B18]">
            <strong className="font-display text-lg font-extrabold text-[#1E4D2B]">
              {product.price}
            </strong>{' '}
            <span className="text-xs text-[#4A4E47]">em {product.priceDate}</span>
          </p>

          <a
            href={href}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(href);
            }}
            className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-[#1E4D2B] bg-white px-4 py-2 text-sm font-bold text-[#1E4D2B] transition-colors hover:bg-[#1E4D2B] hover:text-white no-underline"
          >
            <span>Ler análise completa</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
