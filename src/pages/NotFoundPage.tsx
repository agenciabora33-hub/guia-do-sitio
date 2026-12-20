import { PILLARS } from '../utils/links';
import { SearchCatalog } from '../components/SearchCatalog';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 text-center space-y-6">
      <p className="font-mono text-sm font-bold text-[#C85A17]">Erro 404</p>
      <h1 className="font-display text-[2rem] font-extrabold text-[#1C1B18] leading-[1.12]">
        Página não encontrada no Guia do Sítio
      </h1>
      <p className="text-base leading-[1.6] text-[#3D3A34]">
        O endereço acessado não corresponde a uma análise, guia ou pilar ativo. Pesquise no
        catálogo abaixo ou volte para uma das frentes rurais.
      </p>

      <div className="text-left">
        <SearchCatalog onNavigate={onNavigate} />
      </div>

      <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center gap-3 pt-2">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-[#1E4D2B] px-5 py-3 text-base sm:text-sm font-bold text-white shadow-sm hover:bg-[#15381F] min-h-[48px]"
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
            className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl border-2 border-[#D6CFC2] bg-white px-5 py-3 text-base sm:text-sm font-bold text-[#1C1B18] shadow-xs hover:border-[#1E4D2B] hover:text-[#1E4D2B] min-h-[48px]"
          >
            {pillar.shortTitle}
          </a>
        ))}
      </div>
    </div>
  );
}
