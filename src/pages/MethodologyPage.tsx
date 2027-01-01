import { useState } from 'react';
import { ChevronDown, ChevronUp, FileText, MessageSquare, ShieldCheck, Ban } from 'lucide-react';
import { METHODOLOGY_FAQS } from '../utils/seo';

interface MethodologyPageProps {
  onNavigate: (path: string) => void;
}

const CRITERIA = [
  {
    icon: FileText,
    title: 'Manual vs Anúncio',
    text: 'Sempre que encontramos PDF oficial ou ficha no site do fabricante, confrontamos potência, cilindrada, alcance linear real, voltagem, temperatura máxima e restrições de uso com o título do anúncio.',
  },
  {
    icon: MessageSquare,
    title: 'Relatos reais de compradores',
    text: 'Resumimos pontos elogiados, queixas recorrentes, cuidados de montagem e histórico público de atendimento ou garantia para antecipar limitações práticas antes da compra.',
  },
  {
    icon: ShieldCheck,
    title: 'Preço real com data',
    text: 'Cada produto exibe o preço observado na data exata de consulta exibida junto ao valor de cada modelo e ao botão Valor Atual no Mercado Livre para confirmação imediata de valor, estoque e frete.',
  },
  {
    icon: Ban,
    title: 'Zero notas ou testes inventados',
    text: 'Não usamos pontuação aberta, estrelas próprias ou pesos artificiais, nem afirmamos ter realizado testes físicos em laboratório ou campo.',
  },
];

export function MethodologyPage({ onNavigate }: MethodologyPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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
        <span className="font-bold text-[#1C1B18]">Como Avaliamos</span>
      </nav>

      <header className="space-y-3 border-b border-[#E6E6DF] pb-6">
        <p className="text-xs font-bold uppercase tracking-wider text-[#C85A17]">
          Metodologia editorial · Revisada em 01/01/2027
        </p>
        <h1 className="font-display text-3xl font-extrabold leading-[1.15] text-[#1C1B18] sm:text-4xl">
          Como Avaliamos os Equipamentos
        </h1>
        <p className="text-base leading-[1.65] text-[#4A4E47]">
          Critérios objetivos usados em todas as análises do Guia do Sítio, com transparência total
          sobre o que é verificado em documento oficial e o que não é testado fisicamente.
        </p>
      </header>

      <section className="grid gap-5 sm:grid-cols-2">
        {CRITERIA.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-2xl border border-[#E6E6DF] bg-white p-6 space-y-3"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF6EE] text-[#1E4D2B]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-lg font-bold text-[#1C1B18]">{item.title}</h2>
              <p className="text-sm leading-[1.65] text-[#4A4E47]">{item.text}</p>
            </div>
          );
        })}
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-extrabold text-[#1C1B18]">
          Perguntas frequentes sobre o critério
        </h2>
        <div className="divide-y divide-[#E6E6DF] rounded-2xl border border-[#E6E6DF] bg-white">
          {METHODOLOGY_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.question} className="p-5">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-display text-base font-bold text-[#1C1B18]">
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5 shrink-0 text-[#1E4D2B]" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-5 w-5 shrink-0 text-[#4A4E47]" aria-hidden="true" />
                  )}
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm leading-[1.65] text-[#4A4E47]">{faq.answer}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-[#E6E6DF] pt-6 text-sm text-[#4A4E47]">
        Responsável editorial: <strong className="text-[#1C1B18]">Cláudio Ribeiro</strong> ·{' '}
        <a
          href="/sobre/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/sobre/');
          }}
          className="font-semibold text-[#1E4D2B] hover:underline"
        >
          Sobre o Guia do Sítio
        </a>
      </footer>
    </article>
  );
}
