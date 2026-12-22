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
    <article className="mx-auto max-w-[760px] px-4 py-8 sm:px-6 lg:py-14 space-y-10">
      <div className="space-y-2">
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
          <span className="text-[#1C1B18] font-bold">Como Avaliamos</span>
        </nav>

        <AuthorByline updatedAtBr="18/12/2026" onNavigate={onNavigate} />
      </div>

      <header className="space-y-4 border-b border-[#D6CFC2] pb-8">
        <p className="text-sm font-bold uppercase tracking-wide text-[#C85A17]">Metodologia editorial · Veracidade</p>
        <h1 className="font-display text-[2rem] font-extrabold tracking-tight text-[#1C1B18] sm:text-4xl leading-[1.12]">
          Como Avaliamos os Equipamentos no Guia do Sítio
        </h1>
        <p className="text-base leading-[1.6] text-[#1C1B18]">
          Critérios objetivos que aplicamos antes de liberar qualquer análise para indexação nos
          mecanismos de busca.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18]">
          Os 4 pilares da nossa verificação
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border-2 border-[#1E4D2B] bg-white p-5 sm:p-6 shadow-sm space-y-2">
            <p className="font-mono text-sm font-bold text-[#1E4D2B]">01. Ficha técnica e divergências</p>
            <h3 className="font-display text-lg font-bold text-[#1C1B18] leading-snug">
              Leitura cruzada do anúncio
            </h3>
            <p className="text-[15px] font-normal leading-[1.6] text-[#3D3A34]">
              Conferimos título, tabela estruturada, descrição e fotos de etiquetas para apontar
              divergências (como 63cc na ficha e 75 cc no título ou peso não confirmado).
            </p>
          </div>

          <div className="rounded-xl border-2 border-[#C85A17] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm space-y-2">
            <p className="font-mono text-sm font-bold text-[#C85A17]">02. Faixa de preço datada</p>
            <h3 className="font-display text-lg font-bold text-[#1C1B18] leading-snug">
              Orçamento realista sem promessa fixa
            </h3>
            <p className="text-[15px] font-normal leading-[1.6] text-[#3D3A34]">
              Registramos faixa arredondada de preço com data da coleta, desconto observado no dia e
              passo a passo para ativação de cupom da loja quando disponível.
            </p>
          </div>

          <div className="rounded-xl border-2 border-[#1E4D2B] bg-white p-5 sm:p-6 shadow-sm space-y-2">
            <p className="font-mono text-sm font-bold text-[#1E4D2B]">03. Vendedor e garantia</p>
            <h3 className="font-display text-lg font-bold text-[#1C1B18] leading-snug">
              Compra tranquila e devolução
            </h3>
            <p className="text-[15px] font-normal leading-[1.6] text-[#3D3A34]">
              Identificamos loja oficial ou reputação MercadoLíder, histórico de vendas, garantia
              específica do anúncio e janela de devolução da plataforma.
            </p>
          </div>

          <div className="rounded-xl border-2 border-[#C85A17] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm space-y-2">
            <p className="font-mono text-sm font-bold text-[#C85A17]">04. Amostra de avaliações</p>
            <h3 className="font-display text-lg font-bold text-[#1C1B18] leading-snug">
              Elogios, cuidados e críticas
            </h3>
            <p className="text-[15px] font-normal leading-[1.6] text-[#3D3A34]">
              Lemos amostras concretas de comentários (anotando quando a nota reflete catálogo
              agregado) para separar elogios, ajustes práticos e relatos pontuais de 1 estrela (percentual calculado sempre sobre o total de vendas informado no anúncio).
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-xl border-2 border-[#C85A17] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1C1B18]">
          Regra de zero simulação e trava de indexação
        </h2>
        <ul className="space-y-2 text-base leading-[1.6] text-[#1C1B18] list-disc pl-5">
          <li>
            Nunca simulamos testes presenciais, medições de decibelímetro ou bancada não realizados.
          </li>
          <li>
            Nunca inventamos preços, notas, nomes de lojas ou fotos de produtos. Quando uma foto
            oficial ainda não foi verificada, exibimos estado pendente explícito.
          </li>
          <li>
            Páginas cujas ofertas ainda aguardam auditoria completa permanecem fora do mapa do site
            até cumprirem todos os critérios acima.
          </li>
        </ul>
      </section>

      <section aria-labelledby="methodology-faq-heading" className="space-y-4">
        <h2 id="methodology-faq-heading" className="font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#1C1B18]">
          Dúvidas frequentes sobre nossa metodologia
        </h2>
        <div className="divide-y divide-[#D6CFC2] rounded-xl border border-[#D6CFC2] bg-white shadow-sm">
          {METHODOLOGY_FAQS.map((item, index) => {
            const isOpen = openFaq === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold text-[#1C1B18] hover:bg-[#FEF6EE]/60 min-h-[52px]"
                >
                  <span>{item.question}</span>
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5 shrink-0 text-[#1E4D2B]" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-5 w-5 shrink-0 text-[#3D3A34]" aria-hidden="true" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-base leading-[1.6] text-[#1C1B18]">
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
