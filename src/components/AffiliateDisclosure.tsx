interface AffiliateDisclosureProps {
  onNavigate: (path: string) => void;
  compact?: boolean;
}

export function AffiliateDisclosure({ onNavigate, compact = false }: AffiliateDisclosureProps) {
  return (
    <aside
      aria-label="Aviso editorial e transparência de afiliados"
      className={`rounded-xl border border-[#E6E2D8] bg-[#FEF6EE] ${
        compact ? 'px-4 py-3 text-xs' : 'px-5 py-4 text-sm'
      } text-[#3D3A34] leading-relaxed`}
    >
      <p>
        <strong className="font-semibold text-[#1E4D2B]">Transparência editorial:</strong>{' '}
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
          className="font-medium text-[#C85A17] underline underline-offset-4 hover:text-[#A64810]"
        >
          Entenda como avaliamos
        </a>
        .
      </p>
    </aside>
  );
}
