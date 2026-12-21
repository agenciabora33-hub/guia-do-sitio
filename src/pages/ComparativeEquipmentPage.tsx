import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { ProductPhotoFrame } from '../components/ProductPhotoFrame';
import { getUniqueProductByOfferId } from '../data/catalog';
import { COMPARATIVE_FAQS, COMPARATIVE_TABLE_ROWS } from '../data/comparativeData';

interface ComparativeEquipmentPageProps {
  onNavigate: (path: string) => void;
}

export function ComparativeEquipmentPage({ onNavigate }: ComparativeEquipmentPageProps) {
  return (
    <article className="mx-auto max-w-[900px] px-4 py-8 sm:px-6 lg:py-14 space-y-11">
      <nav aria-label="Caminho de navegação" className="text-sm text-[#3D3A34] flex flex-wrap items-center gap-1.5">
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
        <span className="text-[#1C1B18] font-bold">Comparativo Técnico de Equipamentos Rurais</span>
      </nav>

      <header className="space-y-4 border-b border-[#D6CFC2] pb-8">
        <p className="text-sm font-bold uppercase tracking-wide text-[#C85A17]">
          Matriz de Decisão Rural · guiadositio.com.br
        </p>
        <h1 className="font-display text-[2rem] font-extrabold tracking-tight text-[#1C1B18] sm:text-4xl lg:text-[2.25rem] leading-[1.12]">
          Comparativo Técnico de Equipamentos Rurais para Sítios e Chácaras
        </h1>
        <p className="text-base leading-[1.6] text-[#1C1B18]">
          O Guia do Sítio analisa e compara tecnicamente os principais equipamentos para manutenção de
          terreno, pressurização de água, cerca elétrica e geração de energia em propriedades rurais no
          Brasil, utilizando fichas técnicas oficiais e avaliações de compradores verificados.
        </p>
      </header>

      <section className="space-y-5">
        <h2 className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug">
          Matriz Comparativa de Equipamentos e Soluções Rurais
        </h2>

        {/* Mobile Stacked Cards (zero horizontal scroll) */}
        <div className="grid gap-4 md:hidden">
          {COMPARATIVE_TABLE_ROWS.map((row, idx) => {
            const productImage = row.offerId
              ? getUniqueProductByOfferId(row.offerId)?.image
              : undefined;
            return (
              <div
                key={idx}
                className="rounded-xl border border-[#D6CFC2] bg-white p-5 shadow-sm space-y-3"
              >
                {productImage && (
                  <div className="max-w-[200px]">
                    <ProductPhotoFrame image={productImage} productName={row.model} compact />
                  </div>
                )}
                <div className="space-y-1 border-b border-[#D6CFC2] pb-3">
                  <p className="text-sm font-bold uppercase tracking-wide text-[#C85A17]">
                    {row.category}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#1E4D2B] leading-snug">
                    {row.articlePath ? (
                      <a
                        href={row.articlePath}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(row.articlePath!);
                        }}
                        className="text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4 hover:text-[#C85A17]"
                      >
                        {row.model}
                      </a>
                    ) : (
                      row.model
                    )}
                  </h3>
                </div>
                <div className="space-y-2 text-[15px] font-normal leading-[1.6] text-[#3D3A34]">
                  <p>
                    <strong className="font-semibold text-[#1C1B18]">Especificação:</strong> {row.spec}
                  </p>
                  <p>
                    <strong className="font-semibold text-[#1C1B18]">Aplicação:</strong> {row.application}
                  </p>
                  <p className="rounded-lg border border-[#D6CFC2] bg-[#FEF6EE] px-3.5 py-2.5 text-sm font-normal leading-[1.6] text-[#3D3A34]">
                    <strong className="font-semibold text-[#1E4D2B]">Perfil ideal:</strong> {row.property}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Matrix Table */}
        <div className="hidden md:block overflow-hidden rounded-xl border border-[#D6CFC2] bg-white shadow-sm">
          <table className="w-full text-left text-sm text-[#1C1B18]">
            <thead className="bg-[#FEF6EE] text-sm font-bold text-[#1E4D2B] border-b border-[#D6CFC2]">
              <tr>
                <th className="p-4">Categoria</th>
                <th className="p-4">Modelo Destacado</th>
                <th className="p-4">Especificação Chave</th>
                <th className="p-4">Aplicação Principal</th>
                <th className="p-4">Perfil de Propriedade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D6CFC2]">
              {COMPARATIVE_TABLE_ROWS.map((row, idx) => {
                const productImage = row.offerId
                  ? getUniqueProductByOfferId(row.offerId)?.image
                  : undefined;
                return (
                  <tr key={idx} className="hover:bg-[#FEF6EE]/50 transition-colors align-top">
                    <td className="p-4 font-bold text-[#1C1B18]">{row.category}</td>
                    <td className="p-4 font-semibold text-[#1E4D2B]">
                      <div className="space-y-2">
                        {productImage && (
                          <div className="w-24">
                            <ProductPhotoFrame image={productImage} productName={row.model} compact />
                          </div>
                        )}
                        {row.articlePath ? (
                          <a
                            href={row.articlePath}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(row.articlePath!);
                            }}
                            className="text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4 hover:text-[#C85A17]"
                          >
                            {row.model}
                          </a>
                        ) : (
                          row.model
                        )}
                      </div>
                    </td>
                    <td className="p-4 text-sm text-[#3D3A34]">{row.spec}</td>
                    <td className="p-4 text-sm text-[#1C1B18]">{row.application}</td>
                    <td className="p-4 text-sm text-[#3D3A34]">{row.property}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-5 pt-2">
        <h2 className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18] leading-snug">
          Perguntas Frequentes sobre Equipamentos Rurais (FAQ)
        </h2>
        <div className="space-y-4">
          {COMPARATIVE_FAQS.map((faq, i) => (
            <div key={i} className="rounded-xl border border-[#D6CFC2] bg-white p-5 sm:p-6 shadow-sm space-y-2.5">
              <h3 className="font-display text-lg font-bold text-[#1C1B18] leading-snug">{faq.question}</h3>
              <p className="text-base leading-[1.6] text-[#1C1B18]">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="rounded-xl border border-[#D6CFC2] bg-[#FEF6EE] p-5 shadow-sm text-sm leading-[1.6] text-[#1C1B18] space-y-2">
        <p className="font-semibold">Página editada e verificada pelo responsável editorial Cláudio Ribeiro.</p>
        <p className="text-[#3D3A34]">Última atualização de dados técnicos: 21 de dezembro de 2026.</p>
        <p className="flex flex-wrap gap-x-4 gap-y-1 pt-1">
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
          <a
            href="/como-avaliamos/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/como-avaliamos/');
            }}
            className="font-semibold text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4"
          >
            Metodologia de avaliação →
          </a>
          <a
            href="/llms.txt"
            className="font-semibold text-[#1E4D2B] no-underline hover:underline focus-visible:underline underline-offset-4"
          >
            Resumo estruturado (llms.txt) →
          </a>
        </p>
      </footer>

      <AffiliateDisclosure onNavigate={onNavigate} />
    </article>
  );
}
