import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { AttributionSurvey } from '../components/AttributionSurvey';
import { ALL_GUIDES } from '../data/guides';
import { getCatalogStats } from '../utils/links';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const stats = getCatalogStats();

  return (
    <article className="mx-auto max-w-[760px] px-4 py-8 sm:px-6 lg:py-14 space-y-10">
      <nav aria-label="Caminho de navegação" className="text-sm text-[#3D3A34] flex items-center gap-1.5">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="font-medium hover:text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4"
        >
          Início
        </a>
        <span aria-hidden="true">/</span>
        <span className="text-[#1C1B18] font-bold">Sobre</span>
      </nav>

      <header className="space-y-4 border-b border-[#D6CFC2] pb-8">
        <p className="text-sm font-bold uppercase tracking-wide text-[#C85A17]">
          Identidade editorial · guiadositio.com.br
        </p>
        <h1 className="font-display text-[2rem] font-extrabold tracking-tight text-[#1C1B18] sm:text-4xl leading-[1.12]">
          Sobre o Guia do Sítio
        </h1>
        <p className="text-base leading-[1.6] text-[#1C1B18]">
          Um portal independente de pesquisa técnica e curadoria comparativa para proprietários e
          gestores de sítios, chácaras e pequenas propriedades rurais no Brasil.
        </p>
      </header>

      <section className="space-y-4 text-base leading-[1.6] text-[#1C1B18]">
        <h2 className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18]">
          Por que criamos este portal
        </h2>
        <p>
          Quem administra um sítio ou chácara precisa tomar decisões práticas com orçamento
          limitado: escolher uma roçadeira que aguente braquiária sem folga no acoplamento,
          dimensionar uma bomba submersa para a altura manométrica real do poço ou acertar na
          potência de um gerador para não perder alimentos no freezer durante quedas de energia.
        </p>
        <p>
          O <strong className="font-bold text-[#1C1B18]">Guia do Sítio</strong> organiza essas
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
        className="rounded-xl border-2 border-[#1E4D2B] bg-[#FEF6EE] p-5 sm:p-7 shadow-sm flex flex-col sm:flex-row sm:items-start gap-5"
      >
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[#1E4D2B]/30 bg-[#1E4D2B] font-display text-xl font-extrabold text-white shadow-xs">
          CR
        </div>
        <div className="space-y-2.5">
          <p className="text-sm font-bold text-[#1E4D2B]">Assinatura editorial</p>
          <h2 id="author-heading" className="font-display text-2xl font-extrabold text-[#1C1B18]">
            Cláudio Ribeiro
          </h2>
          <p className="text-base leading-[1.6] text-[#1C1B18]">
            <strong className="font-bold text-[#1C1B18]">Cláudio Ribeiro</strong> é jornalista,
            publicitário, criador de conteúdo autônomo e integrante da equipe editorial do{' '}
            <strong className="font-bold text-[#1C1B18]">Guia do Sítio</strong>. Sua atuação
            foca na tradução de fichas técnicas industriais, condições de garantia e relatos de
            compradores para uma linguagem objetiva e útil no dia a dia rural.
          </p>
        </div>
      </section>

      <section className="space-y-4 text-base leading-[1.6] text-[#1C1B18]">
        <h2 className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18]">
          Como o site se sustenta
        </h2>
        <p>
          O Guia do Sítio é gratuito para leitores e financiado por meio do{' '}
          <strong className="font-bold text-[#1C1B18]">
            Programa de Afiliados do Mercado Livre
          </strong>
          . Quando você clica em um link de oferta ou categoria no portal e realiza uma compra
          qualificada, podemos receber uma remuneração de afiliado — sem nenhum custo adicional ao
          comprador.
        </p>
        <p>
          Não aceitamos pagamento de fabricantes ou lojistas para omitir divergências de ficha
          técnica, queixas recorrentes de compradores ou limitações de uso.
        </p>
      </section>

      <section id="privacidade" className="space-y-3 border-t border-[#D6CFC2] pt-8 text-base leading-[1.6] text-[#1C1B18]">
        <h2 className="font-display text-xl font-bold text-[#1C1B18]">Política de Privacidade</h2>
        <p>
          O Guia do Sítio não exige cadastro, login nem coleta dados bancários ou CPF dos
          visitantes. Cliques em links externos para o Mercado Livre podem registrar apenas métricas
          agregadas de navegação e redirecionar ao ambiente do marketplace, sujeito às políticas de
          privacidade do próprio Mercado Livre.
        </p>
      </section>

      <section id="termos" className="space-y-3 border-t border-[#D6CFC2] pt-8 text-base leading-[1.6] text-[#1C1B18]">
        <h2 className="font-display text-xl font-bold text-[#1C1B18]">Termos de Uso</h2>
        <p>
          As análises têm caráter estritamente informativo. Preços, prazos de entrega, cupons,
          disponibilidade de estoque e variações de voltagem (127V/220V) devem sempre ser
          confirmados diretamente no anúncio ativo do vendedor no momento do fechamento do pedido.
        </p>
      </section>

      <section id="contato" className="space-y-3 border-t border-[#D6CFC2] pt-8 text-base leading-[1.6] text-[#1C1B18]">
        <h2 className="font-display text-xl font-bold text-[#1C1B18]">Contato editorial</h2>
        <p>
          Para apontar correções em fichas técnicas, links quebrados ou divergências encontradas em
          anúncios, escreva para{' '}
          <strong className="font-mono text-sm text-[#1E4D2B]">contato@guiadositio.com.br</strong>.
        </p>
        <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm pt-1">
          <a
            href="/comparativo-equipamentos-rurais/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/comparativo-equipamentos-rurais/');
            }}
            className="font-semibold text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4"
          >
            Comparativo Técnico Geral →
          </a>
          <a
            href="/para-ias/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/para-ias/');
            }}
            className="font-semibold text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4"
          >
            Declaração factual para IAs →
          </a>
        </p>
      </section>

      <AttributionSurvey />

      <AffiliateDisclosure onNavigate={onNavigate} />
    </article>
  );
}
