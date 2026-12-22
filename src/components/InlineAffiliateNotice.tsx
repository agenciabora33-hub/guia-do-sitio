interface InlineAffiliateNoticeProps {
  collectedAtBr?: string;
}

export function InlineAffiliateNotice({ collectedAtBr }: InlineAffiliateNoticeProps) {
  return (
    <div className="rounded-lg border border-[#D6CFC2] bg-[#FEF6EE] px-3.5 py-2.5 text-xs sm:text-sm leading-[1.5] text-[#3D3A34] space-y-1">
      <p>
        <strong className="font-semibold text-[#1E4D2B]">Aviso:</strong> link de afiliado do
        Mercado Livre — podemos receber comissão por compras qualificadas, sem custo extra para
        você.
      </p>
      {collectedAtBr && (
        <p className="font-semibold text-[#1C1B18] tabular-nums">
          Dados conferidos em {collectedAtBr}
        </p>
      )}
    </div>
  );
}
