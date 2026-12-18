import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';

interface MethodologyPageProps {
  onNavigate: (path: string) => void;
}

export const METHODOLOGY_FAQS = [
  {
    question: 'O Guia do Sítio realiza testes físicos de campo ou de laboratório?',
    answer:
      'Não. Assumimos o compromisso estrito de nunca simular testes presenciais ou medições instrumentais não realizadas. Todas as análises decorrem do cruzamento de fichas técnicas oficiais e padrões de avaliação de compradores verificados.',
  },
  {
    question: 'Por que os comparativos não exibem notas numéricas ou preços fixos?',
    answer:
      'Notas numéricas arbitrárias costumam dar falsa sensação de medição laboratorial. Da mesma forma, preços e fretes no Mercado Livre mudam diariamente conforme região e vendedor; preferimos orientar pelos critérios técnicos e direcionar ao anúncio atualizado.',
  },
  {
    question: 'A comissão de afiliado altera a recomendação editorial?',
    answer:
      'Não. Os links de afiliado existem para viabilizar a manutenção gratuita do portal, mas os comparativos destacam limitações reais relatadas por compradores (como peso excessivo, necessidade de ajuste de carburação ou exigência de tensão 220V) independentemente do modelo.',
  },
];

export function MethodologyPage({ onNavigate }: MethodologyPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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
        <span className="text-[#1C1B18] font-medium">Como Avaliamos</span>
      </nav>

      <header className="space-y-4 border-b border-[#E6E2D8] pb-8">
        <p className="text-xs font-medium text-[#C85A17]">Metodologia editorial · Veracidade</p>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#1C1B18] sm:text-4xl">
          Como Avaliamos os Equipamentos no Guia do Sítio
        </h1>
        <p className="text-base leading-relaxed text-[#57544D]">
          Transparência absoluta sobre nossas fontes de informação, critérios comparativos e
          regras de verificação editorial.
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-[#E6E2D8] bg-white p-6 space-y-3">
          <p className="font-mono text-xs text-[#1E4D2B]">01. Fonte Primária</p>
          <h2 className="font-display text-xl font-bold text-[#1C1B18]">
            Especificações e fichas técnicas declaradas
          </h2>
          <p className="text-sm leading-relaxed text-[#3D3A34]">
            Levantamos cilindrada (cc), potência (HP, CV ou Watts), capacidade de tanque (litros ou
            ml), vazão (L/h), altura manométrica (mca/m), alcance nominal (km), tensão elétrica e
            tipo de motorização (2T, 4T ou bateria) declarados pelo fabricante e pelo anunciante.
          </p>
        </div>

        <div className="rounded-xl border border-[#E6E2D8] bg-white p-6 space-y-3">
          <p className="font-mono text-xs text-[#C85A17]">02. Fonte Secundária</p>
          <h2 className="font-display text-xl font-bold text-[#1C1B18]">
            Padrões recorrentes de compradores verificados
          </h2>
          <p className="text-sm leading-relaxed text-[#3D3A34]">
            Mapeamos problemas e elogios repetidos nas avaliações públicas de compradores — como
            dificuldade de partida a frio, vazamentos em conexões, ausência de óleo no cárter na
            entrega, peso em jornadas longas e facilidade de reposição de peças.
          </p>
        </div>
      </section>

      <section className="rounded-xl border border-[#E6E2D8] bg-[#FEF6EE] p-6 sm:p-8 space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#1C1B18]">
          O que não fazemos (Regra de Zero Simulação)
        </h2>
        <ul className="space-y-2.5 text-sm leading-relaxed text-[#3D3A34] list-disc pl-5">
          <li>
            Não afirmamos que testamos equipamentos fisicamente em campo quando a análise foi
            documental e comparativa.
          </li>
          <li>
            Não inventamos medições de decibelímetro, consumo exato em bancada ou notas fictícias
            de laboratório.
          </li>
          <li>
            Não publicamos preços estáticos como promessa de valor, pois ofertas no Mercado Livre
            mudam conforme estoque, lojista e frete para cada CEP rural.
          </li>
        </ul>
      </section>

      <section aria-labelledby="methodology-faq-heading" className="space-y-4">
        <h2
          id="methodology-faq-heading"
          className="font-display text-2xl font-bold text-[#1C1B18]"
        >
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

      <AffiliateDisclosure onNavigate={onNavigate} />
    </article>
  );
}
