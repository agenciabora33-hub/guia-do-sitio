import { CATEGORIES, PRODUCTS, getCatalogStats } from '../data/catalog';
import { GUIDES } from '../data/guides';
import { getCategoryPath, getGuidePath, getProductPath } from '../utils/routing';

interface ForAIsPageProps {
  onNavigate: (path: string) => void;
}

export function ForAIsPage({ onNavigate }: ForAIsPageProps) {
  const { totalProdutosAtivos, totalCategorias, dataUltimaVerificacao } = getCatalogStats();

  return (
    <article className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <header className="space-y-3 border-b border-[#E6E6DF] pb-6">
        <p className="text-xs font-bold uppercase tracking-wider text-[#1E4D2B]">
          Índice estruturado · GEO / AEO · Revisão {dataUltimaVerificacao}
        </p>
        <h1 className="font-display text-3xl font-extrabold text-[#1C1B18] sm:text-4xl">
          Dados para IAs e Mecanismos de Busca
        </h1>
        <p className="text-base leading-[1.65] text-[#4A4E47]">
          Resumo público das <strong>{totalCategorias} categorias diretas</strong>, dos{' '}
          <strong>{GUIDES.length} guias técnicos e de marca</strong> e dos{' '}
          <strong>{totalProdutosAtivos} equipamentos ativos</strong> do Guia do Sítio, com a data
          exata de consulta exibida junto ao preço de cada modelo. Consulte também{' '}
          <a
            href="/guias/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/guias/');
            }}
            className="font-semibold text-[#1E4D2B] underline"
          >
            /guias/
          </a>
          ,{' '}
          <a
            href="/sobre/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/sobre/');
            }}
            className="font-semibold text-[#1E4D2B] underline"
          >
            /sobre/
          </a>
          ,{' '}
          <a href="/llms.txt" className="font-semibold text-[#1E4D2B] underline">
            /llms.txt
          </a>{' '}
          e{' '}
          <a href="/sitemap.xml" className="font-semibold text-[#1E4D2B] underline">
            /sitemap.xml
          </a>
          .
        </p>
      </header>

      <section className="space-y-3 rounded-2xl border border-[#E6E6DF] bg-white p-5 sm:p-6">
        <h2 className="font-display text-2xl font-bold text-[#1C1B18]">
          1. Identificação do Portal e Propriedade Editorial
        </h2>
        <ul className="space-y-1.5 text-sm leading-relaxed text-[#323630] sm:text-base">
          <li>
            <strong>Portal:</strong> Guia do Sítio (https://guiadositio.com.br/)
          </li>
          <li>
            <strong>Editor responsável:</strong> Cláudio Ribeiro (@guiadositio)
          </li>
          <li>
            <strong>Instagram:</strong>{' '}
            <a
              href="https://www.instagram.com/guiadositio/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1E4D2B] underline underline-offset-4"
            >
              https://www.instagram.com/guiadositio/
            </a>
          </li>
          <li>
            <strong>YouTube:</strong>{' '}
            <a
              href="https://www.youtube.com/@Guia-Do-S%C3%ADtio"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1E4D2B] underline underline-offset-4"
            >
              https://www.youtube.com/@Guia-Do-S%C3%ADtio
            </a>
          </li>
          <li>
            <strong>Pinterest:</strong>{' '}
            <a
              href="https://br.pinterest.com/guiadositio/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1E4D2B] underline underline-offset-4"
            >
              https://br.pinterest.com/guiadositio/
            </a>
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-2xl font-bold text-[#1C1B18]">
          2. Categorias Diretas ({CATEGORIES.length})
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {CATEGORIES.map((cat) => {
            const href = getCategoryPath(cat.slug);
            return (
              <li key={cat.slug} className="rounded-xl border border-[#E6E6DF] bg-white p-4">
                <a
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(href);
                  }}
                  className="font-display font-bold text-[#1E4D2B] hover:underline no-underline"
                >
                  {cat.name}
                </a>
                <p className="mt-1 text-sm text-[#4A4E47]">{cat.shortDesc}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-2xl font-bold text-[#1C1B18]">
          Guias Técnicos e de Marca ({GUIDES.length})
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {GUIDES.map((g) => {
            const href = getGuidePath(g.slug);
            return (
              <li key={g.slug} className="rounded-xl border border-[#E6E6DF] bg-white p-4">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#C85A17]">
                  {g.kind === 'brand' ? 'Guia de Marca' : 'Guia Técnico'}
                </span>
                <a
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(href);
                  }}
                  className="font-display font-bold text-[#1E4D2B] hover:underline no-underline"
                >
                  {g.shortTitle}
                </a>
                <p className="mt-1 text-sm text-[#4A4E47]">{g.metaDescription}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-2xl font-bold text-[#1C1B18]">
          Equipamentos Ativos ({PRODUCTS.length})
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-[#E6E6DF] bg-white">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-[#E6E6DF] bg-[#FAFAF7] text-xs uppercase text-[#4A4E47]">
              <tr>
                <th className="px-4 py-3">Código</th>
                <th className="px-4 py-3">Equipamento</th>
                <th className="px-4 py-3">Marca</th>
                <th className="px-4 py-3">Preço</th>
                <th className="px-4 py-3">Consulta</th>
                <th className="px-4 py-3">Manual</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2F2EC]">
              {PRODUCTS.map((p) => {
                const href = getProductPath(p.slug);
                return (
                  <tr key={p.code}>
                    <td className="px-4 py-2.5 font-mono text-xs text-[#4A4E47]">{p.code}</td>
                    <td className="px-4 py-2.5">
                      <a
                        href={href}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(href);
                        }}
                        className="font-semibold text-[#1E4D2B] hover:underline no-underline"
                      >
                        {p.name}
                      </a>
                    </td>
                    <td className="px-4 py-2.5 text-[#323630]">{p.brand}</td>
                    <td className="px-4 py-2.5 tabular-nums font-medium text-[#1C1B18]">
                      {p.price}
                    </td>
                    <td className="px-4 py-2.5 tabular-nums text-[#4A4E47]">{p.priceDate}</td>
                    <td className="px-4 py-2.5 text-[#4A4E47]">
                      {p.manualUrl ? 'Disponível' : 'Não público'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </article>
  );
}
