import { PILLARS } from '../utils/links';
import { LogoMark } from './LogoMark';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-10 border-t border-[#E6E2D8] bg-[#1E4D2B] text-[#FAFAF7]">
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
            <p className="text-sm leading-relaxed text-[#E6E2D8]">
              Portal editorial e comparativo para proprietários e gestores de sítios, chácaras e
              pequenas propriedades rurais no Brasil.
            </p>
            <p className="text-xs leading-relaxed text-[#D6CFC2]">
              Responsável editorial: <strong className="text-white">Cláudio Ribeiro</strong> —
              jornalista, publicitário, criador de conteúdo autônomo e integrante da equipe
              editorial do Guia do Sítio.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white">
              Pilares de Equipamentos
            </h2>
            <ul className="space-y-2 text-sm text-[#E6E2D8]">
              {PILLARS.map((pillar) => (
                <li key={pillar.id}>
                  <a
                    href={pillar.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(pillar.path);
                    }}
                    className="inline-flex items-center min-h-[36px] hover:text-white hover:underline underline-offset-4"
                  >
                    {pillar.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white">
              Transparência e Institucional
            </h2>
            <ul className="space-y-2 text-sm text-[#E6E2D8]">
              <li>
                <a
                  href="/sobre/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/sobre/');
                  }}
                  className="inline-flex items-center min-h-[36px] hover:text-white hover:underline underline-offset-4"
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
                  className="inline-flex items-center min-h-[36px] hover:text-white hover:underline underline-offset-4"
                >
                  Como Avaliamos
                </a>
              </li>
              <li>
                <a
                  href="/links/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/links/');
                  }}
                  className="inline-flex items-center min-h-[36px] hover:text-white hover:underline underline-offset-4"
                >
                  Catálogo de Links
                </a>
              </li>
              <li className="pt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#D6CFC2]">
                <a
                  href="/sobre/#privacidade"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/sobre/');
                  }}
                  className="hover:text-white underline underline-offset-4"
                >
                  Privacidade
                </a>
                <a
                  href="/sobre/#termos"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/sobre/');
                  }}
                  className="hover:text-white underline underline-offset-4"
                >
                  Termos de uso
                </a>
                <a
                  href="/sobre/#contato"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/sobre/');
                  }}
                  className="hover:text-white underline underline-offset-4"
                >
                  Contato
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-white/15 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#D6CFC2]">
          <p>
            Participamos do Programa de Afiliados do Mercado Livre. Os links de oferta usam{' '}
            <code>rel=&quot;nofollow sponsored&quot;</code> e não alteram o preço pago pelo
            comprador.
          </p>
          <p className="whitespace-nowrap">© 2026 Guia do Sítio · guiadositio.com.br</p>
        </div>
      </div>
    </footer>
  );
}
