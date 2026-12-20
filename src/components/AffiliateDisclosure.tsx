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
        Nossos comparativos baseiam-se exclusivamente em fichas técnicas declaradas, reputação de
        loja e padrões recorrentes em avaliações de compradores verificados, sem simulação de
        testes presenciais. O Guia do Sítio participa do programa de afiliados do Mercado Livre e
        pode receber remuneração por compras qualificadas, sem custo adicional ao comprador.{' '}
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
          {confirmedDateBr} — preço, desconto e condições confirmados nessa data.
        </p>
      )}
    </aside>
  );
}
