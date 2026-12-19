import { PILLARS } from '../utils/links';
import { SearchCatalog } from '../components/SearchCatalog';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 text-center space-y-6">
      <p className="font-mono text-sm font-medium text-[#C85A17]">Erro 404</p>
      <h1 className="font-display text-3xl font-extrabold text-[#1C1B18]">
        Página não encontrada no Guia do Sítio
      </h1>
      <p className="text-base text-[#57544D]">
        O endereço acessado não corresponde a uma análise, guia ou pilar ativo. Pesquise no
        catálogo abaixo ou volte para uma das frentes rurais.
      </p>

      <div className="text-left">
        <SearchCatalog onNavigate={onNavigate} />
      </div>

      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center rounded-lg bg-[#1E4D2B] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#15381F] min-h-[44px]"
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
            className="inline-flex items-center rounded-lg border border-[#E6E2D8] bg-white px-4 py-2.5 text-sm font-medium text-[#1C1B18] hover:border-[#1E4D2B] min-h-[44px]"
          >
            {pillar.shortTitle}
          </a>
        ))}
      </div>
    </div>
  );
}
