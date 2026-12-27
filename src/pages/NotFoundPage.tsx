import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { getCategoryPath } from '../utils/routing';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-14 sm:px-6 text-center">
      <div className="space-y-3">
        <p className="font-mono text-sm font-bold text-[#C85A17]">Erro 404</p>
        <h1 className="font-display text-3xl font-extrabold text-[#1C1B18] sm:text-4xl">
          Página não encontrada
        </h1>
        <p className="mx-auto max-w-xl text-base text-[#4A4E47]">
          O endereço acessado não existe ou foi redirecionado. Escolha uma das {CATEGORIES.length}{' '}
          categorias ativas abaixo ou volte à página inicial.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2.5">
        {CATEGORIES.map((cat) => {
          const href = getCategoryPath(cat.slug);
          return (
            <a
              key={cat.slug}
              href={href}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(href);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E6DF] bg-white px-4 py-2.5 text-sm font-semibold text-[#1C1B18] hover:border-[#1E4D2B] hover:text-[#1E4D2B] no-underline"
            >
              <span>{cat.name}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          );
        })}
      </div>

      <div>
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-[#1E4D2B] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#15381F] no-underline"
        >
          Voltar ao início
        </a>
      </div>
    </div>
  );
}
