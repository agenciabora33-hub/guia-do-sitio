import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { AuthorByline, AuthorSignatureCard } from '../components/AuthorSignature';
import { METHODOLOGY_FAQS } from '../utils/seo';

interface MethodologyPageProps {
  onNavigate: (path: string) => void;
}

export function MethodologyPage({ onNavigate }: MethodologyPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <article className="mx-auto max-w-[760px] px-4 py-10 sm:px-6 lg:py-14 space-y-10">
      <div className="space-y-2">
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
          <span className="text-[#1C1B18] font-medium">Como Avaliamos</span>
        </nav>

        <AuthorByline updatedAtBr="18/12/2026" onNavigate={onNavigate} />
      </div>

      <header className="space-y-4 border-b border-[#E6E2D8] pb-8">
        <p className="text-xs font-semibold text-[#C85A17]">Metodologia editorial · Veracidade</p>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#1C1B18] sm:text-4xl">
          Como Avaliamos os Equipamentos no Guia do Sítio
        </h1>
        <p className="text-base leading-relaxed text-[#57544D]">
          Critérios objetivos que aplicamos antes de liberar qualquer análise para indexação nos
          mecanismos de busca.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#1C1B18]">
          Os 4 pilares da nossa verificação
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#E6E2D8] bg-white p-5 space-y-2">
            <p className="font-mono text-xs text-[#1E4D2B]">01. Ficha técnica e divergências</p>
            <h3 className="font-display text-base font-bold text-[#1C1B18]">
              Leitura cruzada do anúncio
            </h3>
            <p className="text-xs leading-relaxed text-[#3D3A34]">
              Conferimos título, tabela estruturada, descrição e fotos de etiquetas para apontar
              divergências (como 63cc na ficha e 75 cc no título ou peso não confirmado).
            </p>
          </div>

          <div className="rounded-xl border border-[#E6E2D8] bg-white p-5 space-y-2">
            <p className="font-mono text-xs text-[#C85A17]">02. Faixa de preço datada</p>
            <h3 className="font-display text-base font-bold text-[#1C1B18]">
              Orçamento realista sem promessa fixa
            </h3>
            <p className="text-xs leading-relaxed text-[#3D3A34]">
              Registramos faixa arredondada de preço com data da coleta, desconto observado no dia e
              passo a passo para ativação de cupom da loja quando disponível.
            </p>
          </div>

          <div className="rounded-xl border border-[#E6E2D8] bg-white p-5 space-y-2">
            <p className="font-mono text-xs text-[#1E4D2B]">03. Vendedor e garantia</p>
            <h3 className="font-display text-base font-bold text-[#1C1B18]">
              Compra tranquila e devolução
            </h3>
            <p className="text-xs leading-relaxed text-[#3D3A34]">
              Identificamos loja oficial ou reputação MercadoLíder, histórico de vendas, garantia
              específica do anúncio e janela de devolução da plataforma.
            </p>
          </div>

          <div className="rounded-xl border border-[#E6E2D8] bg-white p-5 space-y-2">
            <p className="font-mono text-xs text-[#C85A17]">04. Amostra de avaliações</p>
            <h3 className="font-display text-base font-bold text-[#1C1B18]">
              Elogios, cuidados e críticas
            </h3>
            <p className="text-xs leading-relaxed text-[#3D3A34]">
              Lemos amostras concretas de comentários (anotando quando a nota reflete catálogo
              agregado) para separar elogios, ajustes obrigatórios e queixas de 1 e 2 estrelas.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-[#E6E2D8] bg-[#FEF6EE] p-6 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1C1B18]">
          Regra de zero simulação e trava de indexação
        </h2>
        <ul className="space-y-2 text-sm leading-relaxed text-[#3D3A34] list-disc pl-5">
          <li>
            Nunca simulamos testes presenciais, medições de decibelímetro ou bancada não realizados.
          </li>
          <li>
            Nunca inventamos preços, notas, nomes de lojas ou fotos de produtos. Quando uma foto
            oficial ainda não foi verificada, exibimos estado pendente explícito.
          </li>
          <li>
            Páginas cujas ofertas ainda aguardam auditoria completa permanecem com{' '}
            <code>noindex, follow</code> e fora do <code>sitemap.xml</code> até cumprirem todos os
            critérios acima.
          </li>
        </ul>
      </section>

      <section aria-labelledby="methodology-faq-heading" className="space-y-4">
        <h2 id="methodology-faq-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
          Dúvidas frequentes sobre nossa metodologia
        </h2>
        <div className="divide-y divide-[#E6E2D8] rounded-xl border border-[#E6E2D8] bg-white">
          {METHODOLOGY_FAQS.map((item, index) => {
            const isOpen = openFaq === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-[#1C1B18] hover:bg-[#FAFAF7] min-h-[48px]"
                >
                  <span>{item.question}</span>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 shrink-0 text-[#1E4D2B]" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#57544D]" aria-hidden="true" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm leading-relaxed text-[#3D3A34]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <AuthorSignatureCard updatedAtBr="18/12/2026" onNavigate={onNavigate} />
      <AffiliateDisclosure onNavigate={onNavigate} />
    </article>
  );
}
