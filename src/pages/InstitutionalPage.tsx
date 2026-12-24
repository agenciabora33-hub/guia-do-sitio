import { ArrowRight, ShieldCheck } from 'lucide-react';
import { AuthorSignatureCard } from '../components/AuthorSignature';
import { INSTITUTIONAL_BY_SLUG, type InstitutionalPageRecord } from '../data/techAndBrandGuides';

interface InstitutionalPageProps {
  slug: InstitutionalPageRecord['slug'];
  onNavigate: (path: string) => void;
}

export function InstitutionalPage({ slug, onNavigate }: InstitutionalPageProps) {
  const page = INSTITUTIONAL_BY_SLUG.get(slug);
  if (!page) return null;

  return (
    <article className="mx-auto max-w-[880px] min-w-0 px-4 py-8 sm:px-6 lg:py-10 space-y-8">
      <nav
        aria-label="Caminho de navegação"
        className="flex items-center gap-1.5 text-sm text-[#3D3A34]"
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
        <span className="font-bold text-[#1C1B18]">{page.shortTitle}</span>
      </nav>

      <header className="space-y-3 border-b border-[#D6CFC2] pb-6">
        <span className="inline-flex items-center gap-1.5 rounded bg-[#FEF6EE] border border-[#D6CFC2] px-2.5 py-1 text-xs font-bold text-[#1E4D2B]">
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Transparência editorial</span>
        </span>
        <h1 className="font-display text-[2rem] font-extrabold tracking-tight text-[#1C1B18] sm:text-4xl leading-[1.14]">
          {page.title}
        </h1>
        <p className="text-base leading-[1.65] text-[#3D3A34]">{page.intro}</p>
        <p className="text-xs sm:text-sm text-[#3D3A34]">
          Atualizado em {page.updatedAtBr}.
        </p>
      </header>

      <div className="space-y-6">
        {page.sections.map((section) => (
          <section
            key={section.heading}
            className="rounded-xl border border-[#D6CFC2] bg-white p-5 sm:p-6 shadow-sm space-y-3"
          >
            <h2 className="font-display text-xl font-bold text-[#1E4D2B] leading-snug">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-base leading-[1.65] text-[#1C1B18]">
                {paragraph}
              </p>
            ))}
            {section.bullets && section.bullets.length > 0 && (
              <ul className="space-y-2 text-base leading-[1.6] text-[#1C1B18] list-disc pl-5 pt-1">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <a
          href="/como-avaliamos/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/como-avaliamos/');
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-[#1E4D2B] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#15381F] min-h-[48px] no-underline"
        >
          <span>Ler metodologia editorial</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
        <a
          href="/sobre/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/sobre/');
          }}
          className="inline-flex items-center gap-2 rounded-xl border-2 border-[#D6CFC2] bg-white px-5 py-3 text-sm font-bold text-[#1C1B18] hover:border-[#1E4D2B] hover:text-[#1E4D2B] min-h-[48px] no-underline"
        >
          <span>Sobre Cláudio Ribeiro</span>
        </a>
      </div>

      <AuthorSignatureCard updatedAtBr={page.updatedAtBr} onNavigate={onNavigate} />
    </article>
  );
}
