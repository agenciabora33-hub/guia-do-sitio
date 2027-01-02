import { CATEGORIES } from '../data/catalog';
import { getCategoryPath } from '../utils/routing';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-[#E6E6DF] bg-[#1E4D2B] text-[#FAFAF7]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              aria-label="Guia do Sítio — Página inicial"
              className="inline-flex items-center rounded-lg bg-[#FAFAF7] px-3 py-2 no-underline"
            >
              <picture className="inline-flex shrink-0 items-center">
                <source type="image/webp" srcSet="/images/brand/logo-site.webp" />
                <img
                  src="/images/brand/logo-site.png"
                  alt="Guia do Sítio"
                  width={560}
                  height={162}
                  loading="lazy"
                  decoding="async"
                  className="h-9 w-auto shrink-0 object-contain"
                />
              </picture>
            </a>
            <p className="text-sm leading-[1.6] text-[#E6ECE7]">
              Guias independentes e análises documentais de equipamentos para sítios, chácaras e
              pequenas propriedades rurais no Brasil.
            </p>
            <p className="text-sm leading-[1.6] text-[#E6ECE7]">
              Editor responsável: <strong className="font-semibold text-white">Cláudio Ribeiro</strong>
            </p>
            <ul aria-label="Canais oficiais" className="space-y-2 text-sm text-[#E6ECE7]">
              <li>
                <a
                  href="https://www.instagram.com/guiadositio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-[#E6ECE7] no-underline hover:text-white hover:underline underline-offset-4"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 shrink-0 fill-none stroke-current"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                  <span>Instagram: <strong className="font-semibold text-white">@guiadositio</strong></span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/@Guia-Do-S%C3%ADtio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-[#E6ECE7] no-underline hover:text-white hover:underline underline-offset-4"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 shrink-0 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
                  </svg>
                  <span>YouTube: <strong className="font-semibold text-white">@Guia-Do-Sítio</strong></span>
                </a>
              </li>
              <li>
                <a
                  href="https://br.pinterest.com/guiadositio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-[#E6ECE7] no-underline hover:text-white hover:underline underline-offset-4"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 shrink-0 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M12.02 2C6.49 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.18-4.99 1.18-4.99s-.3-.6-.3-1.49c0-1.4.81-2.44 1.82-2.44.86 0 1.27.64 1.27 1.42 0 .86-.55 2.15-.83 3.35-.24 1 .5 1.82 1.49 1.82 1.79 0 3.16-1.89 3.16-4.61 0-2.41-1.73-4.1-4.2-4.1-2.86 0-4.54 2.15-4.54 4.37 0 .87.33 1.79.75 2.3a.3.3 0 0 1 .07.29c-.08.32-.25 1-.28 1.14-.04.19-.15.23-.34.14-1.26-.59-2.05-2.43-2.05-3.91 0-3.18 2.31-6.11 6.67-6.11 3.5 0 6.22 2.5 6.22 5.83 0 3.48-2.19 6.28-5.24 6.28-1.02 0-1.98-.53-2.31-1.16l-.63 2.4c-.23.88-.84 1.98-1.25 2.65.94.29 1.94.45 2.98.45 5.52 0 10-4.48 10-10S17.54 2 12.02 2Z" />
                  </svg>
                  <span>Pinterest: <strong className="font-semibold text-white">@guiadositio</strong></span>
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-5 space-y-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-wide text-[#FEF6EE]">
              Categorias ({CATEGORIES.length})
            </h2>
            <ul className="grid gap-y-2 gap-x-4 sm:grid-cols-2 text-sm text-[#E6ECE7]">
              {CATEGORIES.map((cat) => {
                const catPath = getCategoryPath(cat.slug);
                return (
                  <li key={cat.slug}>
                    <a
                      href={catPath}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(catPath);
                      }}
                      className="inline-flex items-center py-0.5 no-underline hover:text-white hover:underline underline-offset-4"
                    >
                      {cat.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-wide text-[#FEF6EE]">
              Institucional
            </h2>
            <ul className="space-y-2 text-sm text-[#E6ECE7]">
              <li>
                <a
                  href="/guias/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/guias/');
                  }}
                  className="no-underline hover:text-white hover:underline underline-offset-4"
                >
                  Guias Técnicos e de Marca
                </a>
              </li>
              <li>
                <a
                  href="/links/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/links/');
                  }}
                  className="no-underline hover:text-white hover:underline underline-offset-4"
                >
                  Catálogo (@guiadositio)
                </a>
              </li>
              <li>
                <a
                  href="/sobre/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/sobre/');
                  }}
                  className="no-underline hover:text-white hover:underline underline-offset-4"
                >
                  Sobre o Guia do Sítio
                </a>
              </li>
              <li>
                <a
                  href="/como-avaliamos/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/como-avaliamos/');
                  }}
                  className="no-underline hover:text-white hover:underline underline-offset-4"
                >
                  Como Avaliamos
                </a>
              </li>
              <li>
                <a
                  href="/politica-de-privacidade/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/politica-de-privacidade/');
                  }}
                  className="no-underline hover:text-white hover:underline underline-offset-4"
                >
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a
                  href="/termos-de-uso/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/termos-de-uso/');
                  }}
                  className="no-underline hover:text-white hover:underline underline-offset-4"
                >
                  Termos de Uso
                </a>
              </li>
              <li>
                <a
                  href="/contato/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contato/');
                  }}
                  className="no-underline hover:text-white hover:underline underline-offset-4"
                >
                  Contato
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/20 pt-6 text-xs text-[#E6ECE7] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Guia do Sítio · guiadositio.com.br · Editor: Cláudio Ribeiro</p>
          <p>
            <a
              href="/politica-de-afiliados/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/politica-de-afiliados/');
              }}
              className="no-underline hover:text-white hover:underline underline-offset-4"
            >
              Política de Afiliados
            </a>
            {' · '}
            <a
              href="/sitemap.xml"
              className="no-underline hover:text-white hover:underline underline-offset-4"
            >
              Sitemap
            </a>
            {' · '}
            <a
              href="/llms.txt"
              className="no-underline hover:text-white hover:underline underline-offset-4"
            >
              llms.txt
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
