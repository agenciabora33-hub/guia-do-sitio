import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { ALL_GUIDES } from '../data/guides';
import { getCatalogStats } from '../utils/links';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const stats = getCatalogStats();

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14 space-y-10">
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
        <p className="text-xs font-medium text-[#C85A17]">Identidade editorial · guiadositio.com.br</p>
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
          limitado: escolher uma roçadeira que aguente braquiária sem quebrar o eixo, dimensionar
          uma bomba submersa para a profundidade do poço ou acertar na potência de um gerador para
          não perder alimentos no freezer em quedas de energia.
        </p>
        <p>
          O <strong className="font-semibold text-[#1C1B18]">Guia do Sítio</strong> organiza essas
          escolhas em {stats.totalPillars} frentes essenciais — Manutenção, Pulverização, Água e
          Irrigação, e Cerca e Energia — cobrindo atualmente {ALL_GUIDES.length} guias comparativos,{' '}
          {stats.totalProducts} modelos específicos e {stats.totalCategories} catálogos gerais (
          {stats.totalLinks} links verificados no Mercado Livre) para evitar compras
          subdimensionadas.
        </p>
      </section>

      <section
        aria-labelledby="author-heading"
        className="rounded-xl border border-[#E6E2D8] bg-[#FEF6EE] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-6"
      >
        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#E6E2D8] bg-white p-1">
          <img
            src="/assets/aistudio/guia_do_sitio_icon_c91cca27.jpg"
            alt="Ícone oficial do Guia do Sítio"
            width={80}
            height={80}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover scale-[1.08]"
          />
        </div>
        <div className="space-y-3">
          <p className="text-xs font-medium text-[#1E4D2B]">Assinatura editorial</p>
          <h2 id="author-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
            Cláudio Ribeiro
          </h2>
          <p className="text-base leading-relaxed text-[#3D3A34]">
            <strong className="font-semibold text-[#1C1B18]">Cláudio Ribeiro</strong> é jornalista,
            publicitário, criador de conteúdo autônomo e integrante da equipe editorial do{' '}
            <strong className="font-semibold text-[#1C1B18]">Guia do Sítio</strong>. Sua atuação
            foca na tradução de fichas técnicas industriais e manuais de equipamentos rurais para
            uma linguagem objetiva, verificável e útil no dia a dia do campo.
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
          . Quando você clica em um link de oferta ou categoria identificado com{' '}
          <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-[#E6E2D8]">
            rel="nofollow sponsored"
          </code>{' '}
          e realiza uma compra qualificada, o portal pode receber uma comissão — sem nenhum custo
          adicional no valor pago por você.
        </p>
        <p>
          Nossa curadoria não garante preços fixos (que variam diariamente conforme lojistas e
          frete regional) nem aceita pagamento para ocultar queixas recorrentes de compradores.
        </p>
      </section>

      <AffiliateDisclosure onNavigate={onNavigate} />
    </article>
  );
}
