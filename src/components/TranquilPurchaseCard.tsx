import { AlertCircle, CheckCircle2, ShieldCheck, Store, Tag } from 'lucide-react';
import type { UniqueProductRecord } from '../data/catalog';

interface TranquilPurchaseCardProps {
  product: UniqueProductRecord;
}

export function TranquilPurchaseCard({ product }: TranquilPurchaseCardProps) {
  const { priceInfo, salesAndReviews, sellerInfo, warrantyReturn } = product;

  const hasVerifiedCommercialData = Boolean(priceInfo || sellerInfo || warrantyReturn);

  if (!hasVerifiedCommercialData) {
    return (
      <section
        aria-labelledby="tranquil-purchase-heading"
        className="rounded-xl border border-[#E6E2D8] bg-white p-5 sm:p-6 space-y-3"
      >
        <div className="flex items-center gap-2 text-[#1E4D2B]">
          <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
          <h2 id="tranquil-purchase-heading" className="font-display text-xl font-bold text-[#1C1B18]">
            Compra tranquila: verificação comercial em andamento
          </h2>
        </div>
        <p className="text-sm leading-relaxed text-[#57544D]">
          Os dados comerciais deste anúncio (faixa de preço arredondada datada, desconto do dia,
          cupom, nome e reputação da loja, vendas registradas, garantia específica e devolução)
          ainda não foram verificados na íntegra. Por esse motivo, esta página permanece fora dos
          mecanismos de busca até a conclusão da auditoria.
        </p>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="tranquil-purchase-heading"
      className="rounded-xl border border-[#E6E2D8] bg-white p-5 sm:p-6 space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E2D8] pb-3.5">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-[#1E4D2B] shrink-0" aria-hidden="true" />
          <h2 id="tranquil-purchase-heading" className="font-display text-xl font-bold text-[#1C1B18]">
            Compra tranquila: loja, garantia, faixa de preço e cupom
          </h2>
        </div>
        {priceInfo && (
          <span className="text-xs font-medium text-[#57544D] tabular-nums">
            Coleta registrada em {priceInfo.collectedAtBr}
          </span>
        )}
      </div>

      {/* Top Grid: Price/Coupon + Seller/Sales + Warranty/Return */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-[#E6E2D8] bg-[#FEF6EE] p-4 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#C85A17]">
            <Tag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Faixa de preço e desconto</span>
          </div>
          {priceInfo ? (
            <>
              <p className="font-display text-lg font-extrabold text-[#1C1B18] tabular-nums">
                {priceInfo.formattedRange}
              </p>
              <p className="text-xs leading-relaxed text-[#3D3A34]">
                <strong className="font-semibold text-[#1C1B18]">{priceInfo.discountSummary}</strong>{' '}
                (referência de {priceInfo.collectedAtBr}; valores variam por variação e frete).
              </p>
              {priceInfo.couponAvailable && (
                <p className="text-xs font-medium text-[#1E4D2B]">{priceInfo.couponTitle}</p>
              )}
            </>
          ) : (
            <p className="text-xs text-[#57544D]">
              Faixa de preço arredondada, desconto do dia e cupom pendentes de verificação.
            </p>
          )}
        </div>

        <div className="rounded-lg border border-[#E6E2D8] bg-[#FAFAF7] p-4 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1E4D2B]">
            <Store className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Vendedor e volume no catálogo</span>
          </div>
          {sellerInfo ? (
            <>
              <p className="font-display text-base font-bold text-[#1C1B18]">
                {sellerInfo.storeName}
              </p>
              <p className="text-xs text-[#3D3A34]">
                {sellerInfo.isOfficialStore ? 'Loja Oficial · ' : ''}
                {sellerInfo.badge} · <span className="tabular-nums">{sellerInfo.storeSalesLabel}</span>
              </p>
              {salesAndReviews && (
                <p className="text-xs text-[#3D3A34]">
                  Anúncio: <strong className="text-[#1C1B18]">{salesAndReviews.productSalesLabel}</strong>
                </p>
              )}
              <p className="text-xs text-[#57544D]">{sellerInfo.invoiceAndSeals}</p>
            </>
          ) : (
            <p className="text-xs text-[#57544D]">
              {salesAndReviews
                ? `Volume do anúncio: ${salesAndReviews.productSalesLabel}. Dados completos da loja pendentes.`
                : 'Dados da loja, reputação e volume de vendas pendentes de verificação.'}
            </p>
          )}
        </div>

        <div className="rounded-lg border border-[#E6E2D8] bg-[#FAFAF7] p-4 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1E4D2B]">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Garantia e devolução</span>
          </div>
          {warrantyReturn ? (
            <>
              <p className="text-sm font-semibold text-[#1C1B18]">
                {warrantyReturn.specificWarranty}
              </p>
              <p className="text-xs font-medium text-[#1E4D2B]">{warrantyReturn.platformReturn}</p>
              <p className="text-xs leading-relaxed text-[#57544D]">
                {warrantyReturn.sellerGuaranteeNote}
              </p>
            </>
          ) : (
            <p className="text-xs text-[#57544D]">
              Garantia específica do fabricante/vendedor e política de devolução pendentes de
              confirmação no anúncio.
            </p>
          )}
        </div>
      </div>

      {/* Coupon Steps when available */}
      {priceInfo?.couponAvailable && priceInfo.couponSteps.length > 0 && (
        <div className="rounded-lg border border-[#D6CFC2] bg-[#FEF6EE] p-4 space-y-2">
          <p className="text-xs font-semibold text-[#1E4D2B]">
            Como ativar o cupom antes de fechar o pedido:
          </p>
          <ol className="grid gap-1.5 sm:grid-cols-2 text-xs text-[#3D3A34] list-decimal pl-4">
            {priceInfo.couponSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      )}

      {/* Trust & Problem Signals */}
      {sellerInfo && (sellerInfo.trustSignals.length > 0 || sellerInfo.problemSignals.length > 0) && (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-[#E6E2D8] bg-[#FAFAF7] p-4 space-y-2">
            <h3 className="font-display text-sm font-bold text-[#1E4D2B] flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              Sinais de confiança confirmados
            </h3>
            <ul className="space-y-1.5 text-xs leading-relaxed text-[#3D3A34] list-disc pl-4">
              {sellerInfo.trustSignals.map((sig) => (
                <li key={sig}>{sig}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-[#E6E2D8] bg-[#FAFAF7] p-4 space-y-2">
            <h3 className="font-display text-sm font-bold text-[#C85A17] flex items-center gap-1.5">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              Sinais de atenção antes de pagar
            </h3>
            <ul className="space-y-1.5 text-xs leading-relaxed text-[#3D3A34] list-disc pl-4">
              {sellerInfo.problemSignals.map((sig) => (
                <li key={sig}>{sig}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
