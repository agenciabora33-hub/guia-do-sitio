import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { ALL_GUIDES } from '../data/guides';
import { getCatalogStats } from '../utils/links';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const stats = getCatalogStats();

  return (
    <article className="mx-auto max-w-[760px] px-4 py-10 sm:px-6 lg:py-14 space-y-10">
      <nav aria-label="Caminho de navegação" className="text-xs text-[#57544D] flex items-center gap-2">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="hover:text-[#1E4D2B] underline underline-offset-4"
        >
          Início
        </a>
        <span aria-hidden="true">/</span>
        <span className="text-[#1C1B18] font-medium">Sobre</span>
      </nav>

      <header className="space-y-4 border-b border-[#E6E2D8] pb-8">
        <p className="text-xs font-semibold text-[#C85A17]">
          Identidade editorial · guiadositio.com.br
        </p>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#1C1B18] sm:text-4xl">
          Sobre o Guia do Sítio
        </h1>
        <p className="text-base leading-relaxed text-[#57544D]">
          Um portal independente de pesquisa técnica e curadoria comparativa para proprietários e
          gestores de sítios, chácaras e pequenas propriedades rurais no Brasil.
        </p>
      </header>

      <section className="space-y-4 text-base leading-relaxed text-[#3D3A34]">
        <h2 className="font-display text-2xl font-bold text-[#1C1B18]">
          Por que criamos este portal
        </h2>
        <p>
          Quem administra um sítio ou chácara precisa tomar decisões práticas com orçamento
          limitado: escolher uma roçadeira que aguente braquiária sem folga no acoplamento,
          dimensionar uma bomba submersa para a altura manométrica real do poço ou acertar na
          potência de um gerador para não perder alimentos no freezer durante quedas de energia.
        </p>
        <p>
          O <strong className="font-semibold text-[#1C1B18]">Guia do Sítio</strong> organiza essas
          escolhas em {stats.totalPillars} pilares essenciais — Manutenção, Pulverização, Água e
          Irrigação, e Cerca e Energia — cobrindo {ALL_GUIDES.length} guias comparativos,{' '}
          {stats.totalUniqueModels} modelos únicos ({stats.totalOffers} ofertas catalogadas e{' '}
          {stats.totalCategories} catálogos gerais, somando {stats.totalLinks} links no Mercado
          Livre).
        </p>
      </section>

      <section
        id="claudio-ribeiro"
        aria-labelledby="author-heading"
        className="rounded-xl border border-[#E6E2D8] bg-[#FEF6EE] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-start gap-5"
      >
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[#D6CFC2] bg-[#1E4D2B] font-display text-xl font-extrabold text-white">
          CR
        </div>
        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-[#1E4D2B]">Assinatura editorial</p>
          <h2 id="author-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
            Cláudio Ribeiro
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#3D3A34]">
            <strong className="font-semibold text-[#1C1B18]">Cláudio Ribeiro</strong> é jornalista,
            publicitário, criador de conteúdo autônomo e integrante da equipe editorial do{' '}
            <strong className="font-semibold text-[#1C1B18]">Guia do Sítio</strong>. Sua atuação
            foca na tradução de fichas técnicas industriais, condições de garantia e relatos de
            compradores para uma linguagem objetiva e útil no dia a dia rural.
          </p>
        </div>
      </section>

      <section className="space-y-4 text-base leading-relaxed text-[#3D3A34]">
        <h2 className="font-display text-2xl font-bold text-[#1C1B18]">
          Como o site se sustenta
        </h2>
        <p>
          O Guia do Sítio é gratuito para leitores e financiado por meio do{' '}
          <strong className="font-semibold text-[#1C1B18]">
            Programa de Afiliados do Mercado Livre
          </strong>
          . Quando você clica em um link de oferta ou categoria marcado com{' '}
          <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-[#E6E2D8]">
            rel=&quot;nofollow sponsored&quot;
          </code>{' '}
          e realiza uma compra qualificada, o portal pode receber uma remuneração de afiliado — sem
          nenhum custo adicional ao comprador.
        </p>
        <p>
          Não aceitamos pagamento de fabricantes ou lojistas para omitir divergências de ficha
          técnica, queixas recorrentes de compradores ou limitações de uso.
        </p>
      </section>

      <section id="privacidade" className="space-y-3 border-t border-[#E6E2D8] pt-8 text-sm leading-relaxed text-[#3D3A34]">
        <h2 className="font-display text-xl font-bold text-[#1C1B18]">Política de Privacidade</h2>
        <p>
          O Guia do Sítio não exige cadastro, login nem coleta dados bancários ou CPF dos
          visitantes. Cliques em links externos para o Mercado Livre podem registrar apenas métricas
          agregadas de navegação e redirecionar ao ambiente do marketplace, sujeito às políticas de
          privacidade do próprio Mercado Livre.
        </p>
      </section>

      <section id="termos" className="space-y-3 border-t border-[#E6E2D8] pt-8 text-sm leading-relaxed text-[#3D3A34]">
        <h2 className="font-display text-xl font-bold text-[#1C1B18]">Termos de Uso</h2>
        <p>
          As análises têm caráter estritamente informativo. Preços, prazos de entrega, cupons,
          disponibilidade de estoque e variações de voltagem (127V/220V) devem sempre ser
          confirmados diretamente no anúncio ativo do vendedor no momento do fechamento do pedido.
        </p>
      </section>

      <section id="contato" className="space-y-3 border-t border-[#E6E2D8] pt-8 text-sm leading-relaxed text-[#3D3A34]">
        <h2 className="font-display text-xl font-bold text-[#1C1B18]">Contato editorial</h2>
        <p>
          Para apontar correções em fichas técnicas, links quebrados ou divergências encontradas em
          anúncios, escreva para{' '}
          <strong className="font-mono text-xs text-[#1E4D2B]">contato@guiadositio.com.br</strong>.
        </p>
      </section>

      <AffiliateDisclosure onNavigate={onNavigate} />
    </article>
  );
}
