import { ArrowRight, CheckCircle2, ExternalLink, ShieldCheck } from 'lucide-react';
import { getCatalogStats } from '../data/catalog';
import { getCategoryPath } from '../utils/routing';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const {
    totalProdutosAtivos,
    totalCategorias,
    activeCategories,
    dataUltimaVerificacao,
  } = getCatalogStats();

  return (
    <article className="mx-auto max-w-3xl space-y-10 px-4 py-8 sm:px-6 lg:py-12">
      <nav
        aria-label="Caminho de navegação"
        className="flex items-center gap-1.5 text-sm text-[#4A4E47]"
      >
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="hover:text-[#1E4D2B] hover:underline underline-offset-4 no-underline"
        >
          Início
        </a>
        <span aria-hidden="true">/</span>
        <span className="font-bold text-[#1C1B18]">Sobre</span>
      </nav>

      <header className="space-y-3 border-b border-[#E6E6DF] pb-6">
        <p className="text-xs font-bold uppercase tracking-wider text-[#C85A17]">
          Identidade editorial · guiadositio.com.br · Revisado em 01/01/2027
        </p>
        <h1 className="font-display text-3xl font-extrabold leading-[1.15] text-[#1C1B18] sm:text-4xl">
          Sobre o Guia do Sítio
        </h1>
        <p className="text-base leading-[1.65] text-[#4A4E47]">
          Portal independente de análise documental e guias práticos para proprietários de sítios,
          chácaras e pequenas propriedades rurais no Brasil.
        </p>
      </header>

      {/* Seção 1 — O que organizamos (sempre dinâmico) */}
      <section aria-labelledby="o-que-organizamos-heading" className="space-y-5 text-base leading-[1.7] text-[#323630]">
        <h2
          id="o-que-organizamos-heading"
          className="font-display text-2xl font-extrabold text-[#1C1B18]"
        >
          O que organizamos
        </h2>
        <p>
          O Guia do Sítio reúne atualmente{' '}
          <strong>{totalProdutosAtivos} análises individuais</strong> distribuídas em{' '}
          <strong>{totalCategorias} categorias diretas</strong>, com fotos reais dos produtos,
          preços datados e leitura crítica entre o anúncio e a documentação oficial do fabricante.
        </p>

        <dl className="grid gap-3 sm:grid-cols-3">
          <div className="flex flex-col justify-between rounded-xl border border-[#E6E6DF] bg-white p-4">
            <dt className="text-xs font-semibold uppercase tracking-wide text-[#4A4E47]">
              Produtos ativos analisados
            </dt>
            <dd className="mt-2 font-display text-2xl font-extrabold leading-none tabular-nums text-[#1E4D2B]">
              {totalProdutosAtivos}
            </dd>
          </div>
          <div className="flex flex-col justify-between rounded-xl border border-[#E6E6DF] bg-white p-4">
            <dt className="text-xs font-semibold uppercase tracking-wide text-[#4A4E47]">
              Categorias diretas
            </dt>
            <dd className="mt-2 font-display text-2xl font-extrabold leading-none tabular-nums text-[#1E4D2B]">
              {totalCategorias}
            </dd>
          </div>
          <div className="flex flex-col justify-between rounded-xl border border-[#E6E6DF] bg-white p-4">
            <dt className="text-xs font-semibold uppercase tracking-wide text-[#4A4E47]">
              Última verificação
            </dt>
            <dd className="mt-2 font-display text-xl font-extrabold leading-none tabular-nums text-[#1E4D2B]">
              {dataUltimaVerificacao}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap gap-2 pt-1">
          {activeCategories.map((cat) => {
            const href = getCategoryPath(cat.slug);
            return (
              <a
                key={cat.slug}
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(href);
                }}
                className="rounded-lg border border-[#E6E6DF] bg-white px-3 py-1.5 text-sm font-medium text-[#1C1B18] hover:border-[#1E4D2B] hover:text-[#1E4D2B] no-underline"
              >
                {cat.name}
              </a>
            );
          })}
        </div>
      </section>

      {/* Seção 2 — Como fazemos nossas análises */}
      <section
        aria-labelledby="metodologia-resumo-heading"
        className="space-y-4 rounded-2xl border border-[#E6E6DF] bg-white p-6 text-base leading-[1.7] text-[#323630] sm:p-8"
      >
        <h2
          id="metodologia-resumo-heading"
          className="font-display text-2xl font-extrabold text-[#1C1B18]"
        >
          Como fazemos nossas análises
        </h2>
        <p>
          Cada análise do Guia do Sítio é documental e independente: cruzamos a ficha técnica do
          anúncio com o manual oficial do fabricante (quando disponível online), avaliamos o
          histórico de reputação do vendedor e reunimos relatos públicos reais de compradores em
          busca de limitações práticas, divergências de ficha e pontos de atenção.
        </p>
        <p>
          Não realizamos testes físicos em laboratório próprio e não usamos pontuações numéricas
          inventadas — quando um dado técnico não é confirmado em fonte confiável, sinalizamos
          explicitamente na própria página.
        </p>
        <div>
          <a
            href="/como-avaliamos/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/como-avaliamos/');
            }}
            className="inline-flex items-center gap-1.5 font-bold text-[#1E4D2B] hover:underline underline-offset-4 no-underline"
          >
            <span>Conhecer a metodologia completa</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Seção 3 — Transparência, comissões, preços e segurança dos links */}
      <section
        aria-labelledby="transparencia-heading"
        className="space-y-4 rounded-2xl border border-[#1E4D2B]/25 bg-white p-6 text-base leading-[1.7] text-[#323630] sm:p-8"
      >
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E4D2B]">
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Transparência e segurança</span>
        </div>
        <h2
          id="transparencia-heading"
          className="font-display text-2xl font-extrabold text-[#1C1B18]"
        >
          Transparência, comissões, preços e segurança dos links
        </h2>

        <ul className="space-y-3.5 text-[15px] leading-[1.65]">
          <li className="flex items-start gap-2.5">
            <CheckCircle2
              className="mt-1 h-4 w-4 shrink-0 text-[#1E4D2B]"
              aria-hidden="true"
            />
            <span>
              <strong className="text-[#1C1B18]">Comissões de afiliados:</strong> o Guia do Sítio
              é mantido por comissões geradas quando o leitor compra através dos nossos links de
              afiliado, sem nenhum custo extra para você. Isso não interfere na independência das
              análises nem nos alertas técnicos apontados em cada review.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2
              className="mt-1 h-4 w-4 shrink-0 text-[#1E4D2B]"
              aria-hidden="true"
            />
            <span>
              <strong className="text-[#1C1B18]">Valores reais na data da verificação:</strong>{' '}
              todos os preços publicados são valores reais coletados na data indicada em cada página
              (última atualização geral do catálogo em{' '}
              <strong className="tabular-nums text-[#1C1B18]">{dataUltimaVerificacao}</strong>) e
              servem apenas como referência base. Como promoções, estoques e fretes mudam com
              frequência, consulte sempre o valor real atual diretamente no site do Mercado Livre
              antes de finalizar sua compra.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <ShieldCheck
              className="mt-1 h-4 w-4 shrink-0 text-[#C85A17]"
              aria-hidden="true"
            />
            <span>
              <strong className="text-[#1C1B18]">Links 100% seguros e verificados:</strong> todos
              os links comerciais publicados neste site são seguros, verificados e direcionam
              exclusivamente para o site oficial do Mercado Livre (usando o link oficial de
              afiliado gerado pela própria plataforma). Não redirecionamos você para lojas
              desconhecidas, intermediários ou páginas externas suspeitas.
            </span>
          </li>
        </ul>

        <div className="pt-1">
          <a
            href="/politica-de-afiliados/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/politica-de-afiliados/');
            }}
            className="inline-flex items-center gap-1.5 font-bold text-[#1E4D2B] hover:underline underline-offset-4 no-underline"
          >
            <span>Ler nossa Política de Afiliados</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Seção 4 — Editor responsável e qualificações */}
      <section
        aria-labelledby="editor-heading"
        className="flex flex-col gap-5 rounded-2xl border border-[#1E4D2B]/30 bg-[#FEF6EE] p-6 sm:flex-row sm:items-start sm:p-8"
      >
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#1E4D2B] font-display text-lg font-extrabold text-white">
          CR
        </div>
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1E4D2B]">
            Editor responsável · Parceiro afiliado autorizado pelo Programa de Afiliados do Mercado
            Livre
          </p>
          <h2 id="editor-heading" className="font-display text-2xl font-extrabold text-[#1C1B18]">
            Cláudio Ribeiro
          </h2>
          <p className="text-base leading-[1.65] text-[#323630]">
            Cláudio Ribeiro é o editor responsável pela curadoria técnica do Guia do Sítio e do
            perfil{' '}
            <a
              href="https://www.instagram.com/guiadositio/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#1E4D2B] underline underline-offset-4"
            >
              Instagram @guiadositio
            </a>
            , do canal{' '}
            <a
              href="https://www.youtube.com/@Guia-Do-S%C3%ADtio"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#1E4D2B] underline underline-offset-4"
            >
              YouTube @Guia-Do-Sítio
            </a>{' '}
            e do perfil{' '}
            <a
              href="https://br.pinterest.com/guiadositio/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#1E4D2B] underline underline-offset-4"
            >
              Pinterest @guiadositio
            </a>
            , além de{' '}
            <strong className="text-[#1C1B18]">
              parceiro afiliado autorizado pelo Programa de Afiliados do Mercado Livre
            </strong>{' '}
            para elaborar análises documentais e recomendações com links oficiais da plataforma.
            Seu trabalho traduz manuais técnicos, divergências de fichas, alertas de garantia e
            relatos públicos de compradores em orientação direta para quem precisa acertar na compra
            de equipamentos rurais.
          </p>
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <a
          href="/como-avaliamos/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/como-avaliamos/');
          }}
          className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#1E4D2B] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#15381F] no-underline"
        >
          <span>Como Avaliamos</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
        <a
          href="/links/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/links/');
          }}
          className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#E6E6DF] bg-white px-5 py-2.5 text-sm font-bold text-[#1C1B18] hover:border-[#1E4D2B] hover:text-[#1E4D2B] no-underline"
        >
          <span>Ver catálogo completo</span>
        </a>
        <a
          href="https://www.youtube.com/@Guia-Do-S%C3%ADtio"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#E6E6DF] bg-white px-5 py-2.5 text-sm font-bold text-[#1C1B18] hover:border-[#C85A17] hover:text-[#C85A17] no-underline"
        >
          <span>YouTube @Guia-Do-Sítio</span>
          <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
        <a
          href="https://www.instagram.com/guiadositio/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#E6E6DF] bg-white px-5 py-2.5 text-sm font-bold text-[#1C1B18] hover:border-[#C85A17] hover:text-[#C85A17] no-underline"
        >
          <span>Instagram @guiadositio</span>
          <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
        <a
          href="https://br.pinterest.com/guiadositio/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#E6E6DF] bg-white px-5 py-2.5 text-sm font-bold text-[#1C1B18] hover:border-[#C85A17] hover:text-[#C85A17] no-underline"
        >
          <span>Pinterest @guiadositio</span>
          <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
        <a
          href="mailto:guia-do-sitio33@gmail.com"
          className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#E6E6DF] bg-white px-5 py-2.5 text-sm font-bold text-[#1C1B18] hover:border-[#1E4D2B] hover:text-[#1E4D2B] no-underline"
        >
          <span>guia-do-sitio33@gmail.com</span>
        </a>
      </div>
    </article>
  );
}
