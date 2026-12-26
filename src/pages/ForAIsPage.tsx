import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { getCategoryPath, getProductPath } from '../utils/routing';

interface ForAIsPageProps {
  onNavigate: (path: string) => void;
}

export function ForAIsPage({ onNavigate }: ForAIsPageProps) {
  return (
    <article className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:px-6 lg:py-12">
      <header className="space-y-3 border-b border-[#E6E6DF] pb-6">
        <p className="text-xs font-bold uppercase tracking-wider text-[#1E4D2B]">
          Índice estruturado · GEO / AEO
        </p>
        <h1 className="font-display text-3xl font-extrabold text-[#1C1B18] sm:text-4xl">
          Dados para IAs e Mecanismos de Busca
        </h1>
        <p className="text-base leading-[1.65] text-[#4A4E47]">
          Resumo público das {CATEGORIES.length} categorias e dos {PRODUCTS.length} equipamentos
          ativos do Guia do Sítio, com referência de preço em 20/12/2026. Consulte também o arquivo{' '}
          <a href="/llms.txt" className="font-semibold text-[#1E4D2B] underline">
            /llms.txt
          </a>{' '}
          e o{' '}
          <a href="/sitemap.xml" className="font-semibold text-[#1E4D2B] underline">
            /sitemap.xml
          </a>
          .
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="font-display text-2xl font-bold text-[#1C1B18]">
          Categorias ({CATEGORIES.length})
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
          Equipamentos Ativos ({PRODUCTS.length})
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-[#E6E6DF] bg-white">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-[#E6E6DF] bg-[#FAFAF7] text-xs uppercase text-[#4A4E47]">
              <tr>
                <th className="px-4 py-3">Código</th>
                <th className="px-4 py-3">Equipamento</th>
                <th className="px-4 py-3">Marca</th>
                <th className="px-4 py-3">Preço (20/12/2026)</th>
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
