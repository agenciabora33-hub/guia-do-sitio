import { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, ChevronUp, Compass, ShieldCheck } from 'lucide-react';
import { AuthorByline, AuthorSignatureCard } from '../components/AuthorSignature';
import { HelpfulFeedback } from '../components/HelpfulFeedback';
import { TECH_GUIDE_BY_SLUG } from '../data/techAndBrandGuides';
import { PILLARS } from '../utils/links';

interface TechGuidePageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function TechGuidePage({ slug, onNavigate }: TechGuidePageProps) {
  const guide = TECH_GUIDE_BY_SLUG.get(slug);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  if (!guide) return null;

  const pillar = PILLARS.find((p) => p.id === guide.pillar)!;
  const pagePath = `/guias/${guide.slug}/`;

  return (
    <article className="mx-auto max-w-[1000px] min-w-0 px-4 py-8 sm:px-6 lg:py-10 space-y-9 pb-24 lg:pb-12">
      <div className="space-y-2">
        <nav
          aria-label="Caminho de navegação"
          className="flex flex-wrap items-center gap-1.5 text-sm text-[#3D3A34]"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="font-medium hover:text-[#1E4D2B] no-underline hover:underline underline-offset-4"
          >
            Início
          </a>
          <span aria-hidden="true">/</span>
          <a
            href={pillar.path}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(pillar.path);
            }}
            className="font-medium hover:text-[#1E4D2B] no-underline hover:underline underline-offset-4"
          >
            {pillar.shortTitle}
          </a>
          <span aria-hidden="true">/</span>
          <span className="font-bold text-[#1C1B18]">{guide.shortTitle}</span>
        </nav>

        <AuthorByline
          publishedAtBr="24/12/2026"
          updatedAtBr="24/12/2026"
          onNavigate={onNavigate}
          extraLabel="Guia conceitual de decisão"
        />
      </div>

      <header className="space-y-4 border-b border-[#D6CFC2] pb-7">
        <span className="inline-flex items-center gap-1.5 rounded bg-[#FEF6EE] border border-[#D6CFC2] px-2.5 py-1 text-xs font-bold text-[#1E4D2B]">
          <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Decisão por tecnologia e cenário</span>
        </span>
        <h1 className="font-display text-[2rem] font-extrabold tracking-tight text-[#1C1B18] sm:text-4xl leading-[1.12]">
          {guide.title}
        </h1>
        <p className="max-w-3xl text-base leading-[1.65] text-[#3D3A34]">
          {guide.seoDescription}
        </p>
      </header>

      <section
        aria-labelledby="tech-direct-answer"
        className="rounded-xl border-2 border-[#1E4D2B] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm space-y-2.5"
      >
        <h2 id="tech-direct-answer" className="font-display text-xl font-bold text-[#1E4D2B]">
          Resposta direta
        </h2>
        <p className="text-base leading-[1.65] text-[#1C1B18]">{guide.directAnswer}</p>
      </section>

      <section className="grid gap-5 md:grid-cols-2" aria-label="Cenários de escolha">
        <div className="rounded-xl border border-[#D6CFC2] bg-white p-5 sm:p-6 shadow-sm space-y-3">
          <h2 className="font-display text-xl font-bold text-[#1E4D2B]">
            Quando priorizar: {guide.optionALabel}
          </h2>
          <ul className="space-y-2 text-base leading-[1.6] text-[#1C1B18] list-disc pl-5">
            {guide.chooseAWhen.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-[#D6CFC2] bg-white p-5 sm:p-6 shadow-sm space-y-3">
          <h2 className="font-display text-xl font-bold text-[#C85A17]">
            Quando priorizar: {guide.optionBLabel}
          </h2>
          <ul className="space-y-2 text-base leading-[1.6] text-[#1C1B18] list-disc pl-5">
            {guide.chooseBWhen.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="tech-criteria-heading" className="space-y-4">
        <h2
          id="tech-criteria-heading"
          className="font-display text-2xl font-extrabold text-[#1C1B18]"
        >
          Critérios técnicos para observar
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {guide.criteria.map((c) => (
            <div
              key={c.label}
              className="rounded-xl border border-[#D6CFC2] bg-white p-5 shadow-sm space-y-3"
            >
              <h3 className="font-display text-lg font-bold text-[#1C1B18]">{c.label}</h3>
              <p className="text-sm leading-[1.6] text-[#3D3A34]">
                <strong className="text-[#1E4D2B]">{guide.optionALabel}:</strong> {c.optionA}
              </p>
              <p className="text-sm leading-[1.6] text-[#3D3A34] border-t border-[#D6CFC2]/70 pt-2.5">
                <strong className="text-[#C85A17]">{guide.optionBLabel}:</strong> {c.optionB}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="tech-checklist-heading"
        className="rounded-xl border-2 border-[#1E4D2B] bg-white p-5 sm:p-6 shadow-sm space-y-3"
      >
        <h2
          id="tech-checklist-heading"
          className="font-display text-xl font-bold text-[#1E4D2B] flex items-center gap-2"
        >
          <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>Checklist antes de fechar o pedido</span>
        </h2>
        <ul className="space-y-2 text-base leading-[1.6] text-[#1C1B18]">
          {guide.checklist.map((step) => (
            <li key={step} className="flex items-start gap-2.5">
              <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-[#1E4D2B]" aria-hidden="true" />
              <span>{step}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="tech-faq-heading" className="mx-auto max-w-[760px] space-y-4">
        <h2 id="tech-faq-heading" className="font-display text-2xl font-extrabold text-[#1C1B18]">
          Perguntas frequentes
        </h2>
        <div className="divide-y divide-[#D6CFC2] rounded-xl border border-[#D6CFC2] bg-white shadow-sm">
          {guide.faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold text-[#1C1B18] hover:bg-[#FEF6EE]/60 min-h-[52px]"
                >
                  <span>{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5 shrink-0 text-[#1E4D2B]" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-5 w-5 shrink-0 text-[#3D3A34]" aria-hidden="true" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-base leading-[1.6] text-[#1C1B18]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <div className="rounded-xl border border-[#D6CFC2] bg-[#FEF6EE] p-5 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[#3D3A34]">Próximo passo</p>
          <p className="font-display text-lg font-bold text-[#1C1B18]">
            Explorar modelos catalogados desta categoria
          </p>
        </div>
        <a
          href={guide.relatedCategoryPath}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(guide.relatedCategoryPath);
          }}
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#1E4D2B] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#15381F] min-h-[48px] no-underline"
        >
          <span>{guide.relatedCategoryLabel}</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      </div>

      <HelpfulFeedback pagePath={pagePath} />
      <AuthorSignatureCard updatedAtBr="24/12/2026" onNavigate={onNavigate} />
    </article>
  );
}
