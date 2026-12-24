import { PILLARS } from '../utils/links';
import { LogoMark } from './LogoMark';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-12 border-t border-[#D6CFC2] bg-[#1E4D2B] text-[#FAFAF7]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-12">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-block"
            >
              <LogoMark inverted />
            </a>
            <p className="text-base sm:text-sm leading-[1.6] text-[#FAFAF7]">
              Portal editorial de guias técnicos para proprietários e gestores de sítios, chácaras e
              pequenas propriedades rurais no Brasil.
            </p>
            <p className="text-sm leading-[1.6] text-[#F1EEE7]">
              Responsável editorial: <strong className="text-white">Cláudio Ribeiro</strong> —
              jornalista, publicitário, criador de conteúdo autônomo e integrante da equipe
              editorial do Guia do Sítio.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="font-display text-base font-bold text-white">
              Pilares de Equipamentos
            </h2>
            <ul className="space-y-1 text-base sm:text-sm text-[#FAFAF7]">
              {PILLARS.map((pillar) => (
                <li key={pillar.id}>
                  <a
                    href={pillar.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(pillar.path);
                    }}
                    className="inline-flex items-center min-h-[44px] font-medium no-underline hover:text-white hover:underline focus-visible:underline underline-offset-4"
                  >
                    {pillar.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="font-display text-base font-bold text-white">
              Transparência e Institucional
            </h2>
            <ul className="space-y-1 text-base sm:text-sm text-[#FAFAF7]">
              <li>
                <a
                  href="/sobre/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/sobre/');
                  }}
                  className="inline-flex items-center min-h-[44px] font-medium no-underline hover:text-white hover:underline focus-visible:underline underline-offset-4"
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
                  className="inline-flex items-center min-h-[44px] font-medium no-underline hover:text-white hover:underline focus-visible:underline underline-offset-4"
                >
                  Como Avaliamos
                </a>
              </li>
              <li>
                <a
                  href="/comparativo-equipamentos-rurais/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/comparativo-equipamentos-rurais/');
                  }}
                  className="inline-flex items-center min-h-[44px] font-medium no-underline hover:text-white hover:underline focus-visible:underline underline-offset-4"
                >
                  Guia Técnico Geral
                </a>
              </li>
              <li>
                <a
                  href="/para-ias/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/para-ias/');
                  }}
                  className="inline-flex items-center min-h-[44px] font-medium no-underline hover:text-white hover:underline focus-visible:underline underline-offset-4"
                >
                  Dados para IAs
                </a>
              </li>
              <li>
                <a
                  href="/links/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/links/');
                  }}
                  className="inline-flex items-center min-h-[44px] font-medium no-underline hover:text-white hover:underline focus-visible:underline underline-offset-4"
                >
                  Catálogo de Links
                </a>
              </li>
              <li>
                <a
                  href="/politica-de-afiliados/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/politica-de-afiliados/');
                  }}
                  className="inline-flex items-center min-h-[44px] font-medium no-underline hover:text-white hover:underline focus-visible:underline underline-offset-4"
                >
                  Política de Afiliados
                </a>
              </li>
              <li className="pt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[#F1EEE7]">
                <a
                  href="/privacidade/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/privacidade/');
                  }}
                  className="inline-flex items-center min-h-[44px] no-underline hover:text-white hover:underline focus-visible:underline underline-offset-4"
                >
                  Privacidade
                </a>
                <a
                  href="/contato/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contato/');
                  }}
                  className="inline-flex items-center min-h-[44px] no-underline hover:text-white hover:underline focus-visible:underline underline-offset-4"
                >
                  Contato
                </a>
                <a
                  href="/sitemap.xml"
                  className="inline-flex items-center min-h-[44px] no-underline hover:text-white hover:underline focus-visible:underline underline-offset-4"
                >
                  Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-white/25 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-sm leading-[1.6] text-[#F1EEE7]">
          <p className="font-medium text-white">© 2026 Guia do Sítio · guiadositio.com.br</p>
          <p className="text-left sm:text-right text-sm text-[#F1EEE7]">
            Estratégia digital por{' '}
            <a
              href="https://boradigitalstrategy.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white no-underline hover:underline focus-visible:underline underline-offset-4"
            >
              Agência Bora Digital Strategy
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
