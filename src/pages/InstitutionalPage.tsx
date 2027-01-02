import { ShieldCheck } from 'lucide-react';
import { INSTITUTIONAL_PAGES } from '../data/institutionalContent';
import type { InstitutionalSlug } from '../utils/routing';

interface InstitutionalPageProps {
  slug: InstitutionalSlug;
  onNavigate: (path: string) => void;
}

export function InstitutionalPage({ slug, onNavigate }: InstitutionalPageProps) {
  const page = INSTITUTIONAL_PAGES[slug];

  return (
    <article className="mx-auto max-w-3xl space-y-8 px-4 py-8 sm:px-6 lg:py-12">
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
        <span className="font-bold text-[#1C1B18]">{page.shortTitle}</span>
      </nav>

      <header className="space-y-3 border-b border-[#E6E6DF] pb-6">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1E4D2B]">
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Transparência institucional</span>
        </span>
        <h1 className="font-display text-3xl font-extrabold leading-[1.15] text-[#1C1B18] sm:text-4xl">
          {page.title}
        </h1>
        <p className="text-base leading-[1.65] text-[#4A4E47]">{page.intro}</p>
        <p className="text-xs text-[#4A4E47]">Atualizado em {page.updatedAtBr}.</p>
      </header>

      <div className="space-y-5">
        {page.sections.map((section) => (
          <section
            key={section.heading}
            className="rounded-2xl border border-[#E6E6DF] bg-white p-6 space-y-3"
          >
            <h2 className="font-display text-xl font-bold text-[#1E4D2B]">{section.heading}</h2>
            {section.paragraphs.map((p) => (
              <p key={p} className="text-base leading-[1.65] text-[#323630]">
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="list-disc space-y-2 pl-5 text-base text-[#323630]">
                {section.bullets.map((b) => {
                  const urlMatch = b.match(/^(.*?)\((https:\/\/[^)\s]+)\)(.*)$/);
                  if (urlMatch) {
                    const [, before, url, after] = urlMatch;
                    return (
                      <li key={b}>
                        {before}(
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#1E4D2B] underline underline-offset-4 hover:text-[#C85A17] break-all"
                        >
                          {url}
                        </a>
                        ){after}
                      </li>
                    );
                  }
                  return <li key={b}>{b}</li>;
                })}
              </ul>
            )}
          </section>
        ))}
      </div>

      <footer className="border-t border-[#E6E6DF] pt-6 text-sm text-[#4A4E47]">
        Editor responsável: <strong className="text-[#1C1B18]">Cláudio Ribeiro</strong> · @guiadositio
      </footer>
    </article>
  );
}
