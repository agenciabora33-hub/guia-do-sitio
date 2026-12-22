export const TOP_TRANSPARENCY_TEXT =
  'Transparência: o Guia do Sítio participa do Programa de Afiliados do Mercado Livre e pode receber comissão por compras qualificadas, sem custo extra para você.';

export function TopTransparencyBar() {
  return (
    <div
      role="region"
      aria-label="Aviso de transparência e afiliados"
      className="w-full border-b border-[#D6CFC2] bg-[#FEF6EE] text-[#1C1B18]"
    >
      <div className="mx-auto max-w-6xl px-3.5 py-2 sm:px-6 text-center text-xs sm:text-[13px] leading-[1.45] font-medium">
        <strong className="font-bold text-[#1E4D2B]">Transparência:</strong>{' '}
        o Guia do Sítio participa do Programa de Afiliados do Mercado Livre e pode receber comissão
        por compras qualificadas, sem custo extra para você.
      </div>
    </div>
  );
}
