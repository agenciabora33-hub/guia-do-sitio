import { ArrowRight } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { getCategoryPath } from '../utils/routing';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <article className="mx-auto max-w-3xl space-y-10 px-4 py-8 sm:px-6 lg:py-12">
      <nav aria-label="Caminho de navegação" className="flex items-center gap-1.5 text-sm text-[#4A4E47]">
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
          Identidade editorial · guiadositio.com.br
        </p>
        <h1 className="font-display text-3xl font-extrabold leading-[1.15] text-[#1C1B18] sm:text-4xl">
          Sobre o Guia do Sítio
        </h1>
        <p className="text-base leading-[1.65] text-[#4A4E47]">
          Portal independente de análise documental e guias práticos para proprietários de sítios,
          chácaras e pequenas propriedades rurais no Brasil.
        </p>
      </header>

      <section className="space-y-4 text-base leading-[1.7] text-[#323630]">
        <h2 className="font-display text-2xl font-extrabold text-[#1C1B18]">
          O que organizamos
        </h2>
        <p>
          O Guia do Sítio mantém <strong>{CATEGORIES.length} categorias diretas</strong> e{' '}
          <strong>{PRODUCTS.length} análises individuais</strong> com fotos reais, preços coletados
          com data (20/12/2026) e leitura crítica entre o anúncio do Mercado Livre e a documentação
          oficial do fabricante.
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          {CATEGORIES.map((cat) => {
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

      <section
        aria-labelledby="editor-heading"
        className="flex flex-col gap-5 rounded-2xl border border-[#1E4D2B]/30 bg-[#FEF6EE] p-6 sm:flex-row sm:items-start"
      >
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#1E4D2B] font-display text-lg font-extrabold text-white">
          CR
        </div>
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1E4D2B]">
            Editor responsável
          </p>
          <h2 id="editor-heading" className="font-display text-2xl font-extrabold text-[#1C1B18]">
            Cláudio Ribeiro
          </h2>
          <p className="text-base leading-[1.65] text-[#323630]">
            Cláudio Ribeiro é responsável pela curadoria editorial do Guia do Sítio e do perfil{' '}
            <a
              href="https://www.instagram.com/guiadositio"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#1E4D2B] underline underline-offset-4"
            >
              @guiadositio
            </a>
            , traduzindo fichas técnicas, alertas de garantia e relatos públicos de compradores em
            orientação objetiva para quem precisa acertar na compra rural.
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
      </div>
    </article>
  );
}
