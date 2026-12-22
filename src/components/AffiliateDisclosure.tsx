interface AffiliateDisclosureProps {
  onNavigate: (path: string) => void;
  compact?: boolean;
  confirmedDateBr?: string;
}

export function AffiliateDisclosure({
  onNavigate,
  compact = false,
  confirmedDateBr,
}: AffiliateDisclosureProps) {
  return (
    <aside
      aria-label="Aviso editorial e transparência de afiliados"
      className={`rounded-xl border border-[#D6CFC2] bg-[#FEF6EE] shadow-sm ${
        compact ? 'px-5 py-4 text-sm sm:text-sm' : 'px-5 py-5 text-base sm:text-sm'
      } text-[#1C1B18] leading-[1.6] space-y-1.5`}
    >
      <p>
        <strong className="font-bold text-[#1E4D2B]">Transparência editorial:</strong>{' '}
        Nossos guias técnicos reúnem exclusivamente especificações declaradas, reputação de loja,
        dados de vendas e síntese de avaliações públicas de compradores, sem simulação de testes
        presenciais. O Guia do Sítio participa do Programa de Afiliados do Mercado Livre e pode
        receber comissão por compras qualificadas, sem custo extra para você.{' '}
        <a
          href="/como-avaliamos/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/como-avaliamos/');
          }}
          className="font-bold text-[#C85A17] no-underline hover:underline focus-visible:underline underline-offset-4 hover:text-[#A64810]"
        >
          Entenda como avaliamos
        </a>
        .
      </p>
      {confirmedDateBr && (
        <p className="text-sm text-[#3D3A34] tabular-nums">
          Todas as informações foram verificadas em {confirmedDateBr}. Preços e condições sujeitos a alteração na data da compra.
        </p>
      )}
    </aside>
  );
}
