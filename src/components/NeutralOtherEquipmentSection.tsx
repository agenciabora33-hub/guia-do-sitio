import { ArrowRight } from 'lucide-react';
import { AffiliateLink } from './AffiliateLink';
import { ProductPhotoFrame } from './ProductPhotoFrame';
import type { ProductImageMeta } from '../data/catalog';
import type { AffiliateItem } from '../utils/links';

export interface NeutralEquipmentCardItem {
  id: string;
  name: string;
  purpose: string;
  image?: ProductImageMeta;
  articlePath?: string;
  offerItem?: AffiliateItem;
}

interface NeutralOtherEquipmentSectionProps {
  heading?: string;
  items: NeutralEquipmentCardItem[];
  onNavigate: (path: string) => void;
  pagePath: string;
  guidePath?: string;
  guideLabel?: string;
}

export function NeutralOtherEquipmentSection({
  heading = 'Outros equipamentos desta categoria',
  items,
  onNavigate,
  pagePath,
  guidePath,
  guideLabel,
}: NeutralOtherEquipmentSectionProps) {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="other-equipment-heading" className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h2
            id="other-equipment-heading"
            className="font-display text-2xl font-bold text-[#1C1B18] leading-snug"
          >
            {heading}
          </h2>
          <p className="text-sm sm:text-base leading-[1.6] text-[#3D3A34]">
            Listagem independente de equipamentos relacionados à mesma frente de trabalho no sítio.
          </p>
        </div>
        {guidePath && guideLabel && (
          <a
            href={guidePath}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(guidePath);
            }}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border-2 border-[#1E4D2B] bg-white px-4 py-2.5 text-sm font-bold text-[#1E4D2B] hover:bg-[#1E4D2B] hover:text-white transition-colors min-h-[46px] no-underline"
          >
            <span>{guideLabel}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-[#D6CFC2] bg-white p-4 shadow-sm flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <ProductPhotoFrame image={item.image} productName={item.name} compact />
              <div className="space-y-1.5">
                <h3 className="font-display text-base font-bold text-[#1C1B18] leading-snug">
                  {item.name}
                </h3>
                <p className="text-sm leading-[1.55] text-[#3D3A34]">{item.purpose}</p>
              </div>
            </div>

            {item.articlePath ? (
              <a
                href={item.articlePath}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.articlePath!);
                }}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-[#1E4D2B] bg-[#FEF6EE] px-4 py-2.5 text-sm font-bold text-[#1E4D2B] hover:bg-[#1E4D2B] hover:text-white transition-colors min-h-[44px] no-underline text-center"
              >
                <span>Ver leitura do equipamento</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            ) : item.offerItem ? (
              <AffiliateLink
                item={item.offerItem}
                label="Ver oferta no Mercado Livre"
                variant="secondary"
                className="w-full"
                pagePath={pagePath}
                trackingPosition="other-equipment-neutral-card"
              />
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
