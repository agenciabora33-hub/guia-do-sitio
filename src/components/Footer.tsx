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
              <br />
              Instagram:{' '}
              <a
                href="https://www.instagram.com/guiadositio"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white underline underline-offset-4 hover:text-[#FEF6EE]"
              >
                @guiadositio
              </a>
            </p>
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
