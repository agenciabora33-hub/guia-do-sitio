import { PILLARS } from '../utils/links';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 text-center space-y-6">
      <p className="font-mono text-sm text-[#C85A17]">Erro 404</p>
      <h1 className="font-display text-3xl font-extrabold text-[#1C1B18]">
        Página não encontrada no Guia do Sítio
      </h1>
      <p className="text-base text-[#57544D]">
        O endereço acessado não corresponde a um guia ou pilar ativo. Escolha uma das frentes
        abaixo para continuar navegando.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="rounded-lg bg-[#1E4D2B] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#15381F]"
        >
          Voltar ao Início
        </a>
        {PILLARS.map((pillar) => (
          <a
            key={pillar.id}
            href={pillar.path}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(pillar.path);
            }}
            className="rounded-lg border border-[#E6E2D8] bg-white px-4 py-2.5 text-sm font-medium text-[#1C1B18] hover:border-[#1E4D2B]"
          >
            {pillar.shortTitle}
          </a>
        ))}
      </div>
    </div>
  );
}
