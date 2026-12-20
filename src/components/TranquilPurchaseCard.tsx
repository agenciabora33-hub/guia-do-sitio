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
        className="rounded-xl border border-[#D6CFC2] bg-white p-5 sm:p-6 shadow-sm space-y-3"
      >
        <div className="flex items-center gap-2 text-[#1E4D2B]">
          <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
          <h2 id="tranquil-purchase-heading" className="font-display text-xl font-bold text-[#1C1B18]">
            Compra tranquila: verificação comercial em andamento
          </h2>
        </div>
        <p className="text-base sm:text-sm leading-[1.6] text-[#3D3A34]">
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
      className="rounded-xl border border-[#D6CFC2] bg-white p-5 sm:p-6 shadow-sm space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D6CFC2] pb-4">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="h-6 w-6 text-[#1E4D2B] shrink-0" aria-hidden="true" />
          <h2 id="tranquil-purchase-heading" className="font-display text-xl sm:text-2xl font-bold text-[#1C1B18]">
            Compra tranquila: loja, garantia, faixa de preço e cupom
          </h2>
        </div>
        {priceInfo && (
          <span className="text-sm font-semibold text-[#3D3A34] tabular-nums">
            Coleta registrada em {priceInfo.collectedAtBr}
          </span>
        )}
      </div>

      {/* Top Grid: Price/Coupon + Seller/Sales + Warranty/Return */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-[#D6CFC2] bg-[#FEF6EE] p-5 space-y-2 shadow-xs">
          <div className="flex items-center gap-2 text-sm font-bold text-[#C85A17]">
            <Tag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Faixa de preço e desconto</span>
          </div>
          {priceInfo ? (
            <>
              <p className="font-display text-xl font-bold text-[#1C1B18] tabular-nums leading-snug">
                {priceInfo.formattedRange}
              </p>
              <p className="text-sm font-normal leading-[1.6] text-[#3D3A34]">
                <span className="font-semibold text-[#1C1B18]">{priceInfo.discountSummary}</span>{' '}
                (referência de {priceInfo.collectedAtBr}; valores variam por variação e frete).
              </p>
              {priceInfo.couponAvailable && (
                <p className="text-sm font-semibold text-[#1E4D2B]">{priceInfo.couponTitle}</p>
              )}
            </>
          ) : (
            <p className="text-sm font-normal leading-[1.6] text-[#3D3A34]">
              Faixa de preço arredondada, desconto do dia e cupom pendentes de verificação.
            </p>
          )}
        </div>

        <div className="rounded-xl border border-[#D6CFC2] bg-[#FAFAF7] p-5 space-y-2 shadow-xs">
          <div className="flex items-center gap-2 text-sm font-bold text-[#1E4D2B]">
            <Store className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Vendedor e volume no catálogo</span>
          </div>
          {sellerInfo ? (
            <>
              <p className="font-display text-lg font-bold text-[#1C1B18] leading-snug">
                {sellerInfo.storeName}
              </p>
              <p className="text-sm font-normal leading-[1.6] text-[#3D3A34]">
                {sellerInfo.isOfficialStore ? 'Loja Oficial · ' : ''}
                {sellerInfo.badge} ·{' '}
                <span className="tabular-nums font-semibold text-[#1C1B18]">
                  {sellerInfo.storeSalesLabel}
                </span>
              </p>
              {salesAndReviews && (
                <p className="text-sm font-normal leading-[1.6] text-[#3D3A34]">
                  Anúncio:{' '}
                  <span className="font-semibold text-[#1C1B18]">
                    {salesAndReviews.productSalesLabel}
                  </span>
                </p>
              )}
              <p className="text-sm font-normal leading-[1.6] text-[#3D3A34]">
                {sellerInfo.invoiceAndSeals}
              </p>
            </>
          ) : (
            <p className="text-sm font-normal leading-[1.6] text-[#3D3A34]">
              {salesAndReviews
                ? `Volume do anúncio: ${salesAndReviews.productSalesLabel}. Dados completos da loja pendentes.`
                : 'Dados da loja, reputação e volume de vendas pendentes de verificação.'}
            </p>
          )}
        </div>

        <div className="rounded-xl border border-[#D6CFC2] bg-[#FAFAF7] p-5 space-y-2 shadow-xs">
          <div className="flex items-center gap-2 text-sm font-bold text-[#1E4D2B]">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Garantia e devolução</span>
          </div>
          {warrantyReturn ? (
            <>
              <p className="font-display text-lg font-bold text-[#1C1B18] leading-snug">
                {warrantyReturn.specificWarranty}
              </p>
              <p className="text-sm font-semibold text-[#1E4D2B]">
                {warrantyReturn.platformReturn}
              </p>
              <p className="text-sm font-normal leading-[1.6] text-[#3D3A34]">
                {warrantyReturn.sellerGuaranteeNote}
              </p>
            </>
          ) : (
            <p className="text-sm font-normal leading-[1.6] text-[#3D3A34]">
              Garantia específica do fabricante/vendedor e política de devolução pendentes de
              confirmação no anúncio.
            </p>
          )}
        </div>
      </div>

      {/* Coupon Steps when available */}
      {priceInfo?.couponAvailable && priceInfo.couponSteps.length > 0 && (
        <div className="rounded-xl border-2 border-[#1E4D2B]/30 bg-[#FEF6EE] p-5 space-y-2.5">
          <p className="text-base sm:text-sm font-bold text-[#1E4D2B]">
            Como ativar o cupom antes de fechar o pedido:
          </p>
          <ol className="grid gap-2 sm:grid-cols-2 text-base sm:text-sm leading-[1.6] text-[#1C1B18] list-decimal pl-5">
            {priceInfo.couponSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      )}

      {/* Trust & Problem Signals */}
      {sellerInfo && (sellerInfo.trustSignals.length > 0 || sellerInfo.problemSignals.length > 0) && (
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border-2 border-[#1E4D2B] bg-white p-5 sm:p-6 shadow-sm space-y-3">
            <h3 className="font-display text-lg font-bold text-[#1E4D2B] flex items-start gap-2.5">
              <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-[#1E4D2B]" aria-hidden="true" />
              <span>Sinais de confiança confirmados</span>
            </h3>
            <ul className="space-y-2 text-base sm:text-sm leading-[1.6] text-[#1C1B18] list-disc pl-5">
              {sellerInfo.trustSignals.map((sig) => (
                <li key={sig}>{sig}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border-2 border-[#C85A17] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm space-y-3">
            <h3 className="font-display text-lg font-bold text-[#C85A17] flex items-start gap-2.5">
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5 text-[#C85A17]" aria-hidden="true" />
              <span>Sinais de atenção antes de pagar</span>
            </h3>
            <ul className="space-y-2 text-base sm:text-sm leading-[1.6] text-[#1C1B18] list-disc pl-5">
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
