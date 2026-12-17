import { PILLARS } from '../utils/links';
import { LogoMark } from './LogoMark';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-20 border-t border-[#E6E2D8] bg-[#1E4D2B] text-[#FAFAF7]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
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
                    className="hover:text-white hover:underline underline-offset-4"
                  >
                    {pillar.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white">
              Transparência e Consulta
            </h2>
            <ul className="space-y-2 text-sm text-[#E6E2D8]">
              <li>
                <a
                  href="/sobre/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/sobre/');
                  }}
                  className="hover:text-white hover:underline underline-offset-4"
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
                  className="hover:text-white hover:underline underline-offset-4"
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
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  Central de Links
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#D6CFC2]">
          <p>
            Participamos do Programa de Afiliados do Mercado Livre. Links externos usam{' '}
            <code className="font-mono text-white/90">rel="nofollow sponsored"</code>.
          </p>
          <p>guiadositio.com.br · Brasil</p>
        </div>
      </div>
    </footer>
  );
}
