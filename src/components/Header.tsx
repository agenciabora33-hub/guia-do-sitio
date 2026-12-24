import { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { LogoMark } from './LogoMark';
import { SearchCatalog } from './SearchCatalog';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const NAV_LINKS = [
  { label: 'Manutenção', path: '/manutencao/' },
  { label: 'Pulverização', path: '/pulverizacao/' },
  { label: 'Água e Irrigação', path: '/agua-irrigacao/' },
  { label: 'Cerca e Energia', path: '/cerca-energia/' },
  { label: 'Metodologia', path: '/como-avaliamos/' },
];

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const handleLinkClick = (path: string) => {
    setMobileOpen(false);
    setSearchOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D6CFC2] bg-[#FAFAF7]/90 shadow-xs backdrop-blur-md">
      <div className="mx-auto flex min-h-[60px] max-w-6xl items-center justify-between gap-3 px-3.5 sm:gap-4 sm:px-6">
        {/* Zone 1: Brand wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="ml-0 py-1.5 inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E4D2B] rounded-md shrink-0"
        >
          <LogoMark />
        </a>

        {/* Zone 2: Concise single-line nav links with standardized pillar names */}
        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-5">
          {NAV_LINKS.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.path);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm whitespace-nowrap shrink-0 transition-colors duration-150 underline-offset-8 no-underline ${
                  isActive
                    ? 'font-bold text-[#1E4D2B] hover:underline focus-visible:underline decoration-[#C85A17] decoration-2'
                    : 'font-semibold text-[#3D3A34] hover:text-[#1E4D2B] hover:underline focus-visible:underline decoration-[#1E4D2B]/40'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Search toggle + secondary catalog link + mobile drawer button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setSearchOpen((prev) => !prev);
              setMobileOpen(false);
            }}
            aria-expanded={searchOpen}
            aria-controls="header-search-panel"
            aria-label={searchOpen ? 'Fechar busca no site' : 'Buscar no site'}
            className="inline-flex items-center justify-center rounded-xl border border-[#D6CFC2] bg-white px-2.5 text-sm font-semibold text-[#1C1B18] shadow-xs hover:border-[#1E4D2B] hover:bg-[#FEF6EE] min-h-[44px] min-w-[44px]"
          >
            {searchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
          </button>

          <a
            href="/links/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/links/');
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-xl border-2 border-[#1E4D2B] bg-white px-4 text-sm font-bold text-[#1E4D2B] transition-colors duration-150 hover:bg-[#1E4D2B] hover:text-white whitespace-nowrap shrink-0 min-h-[44px]"
          >
            Catálogo
          </a>

          <button
            type="button"
            onClick={() => {
              setMobileOpen((prev) => !prev);
              setSearchOpen(false);
            }}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="inline-flex lg:hidden items-center justify-center rounded-xl border border-[#D6CFC2] bg-white p-2 text-[#1C1B18] shadow-xs hover:border-[#1E4D2B] hover:bg-[#FEF6EE] min-h-[44px] min-w-[44px]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div
          id="header-search-panel"
          className="border-t border-[#D6CFC2] bg-[#FAFAF7] px-4 py-3.5 sm:px-6"
        >
          <div className="mx-auto max-w-4xl">
            <SearchCatalog
              compact
              onNavigate={handleLinkClick}
              onResultClick={() => setSearchOpen(false)}
            />
          </div>
        </div>
      )}

      {mobileOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Menu móvel"
          className="lg:hidden border-t border-[#D6CFC2] bg-[#FAFAF7] px-4 py-4 sm:px-6 shadow-md"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.path);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-xl px-4 py-3 text-base font-semibold min-h-[48px] flex items-center border transition-colors ${
                    isActive
                      ? 'border-[#1E4D2B] bg-[#FEF6EE] text-[#1E4D2B]'
                      : 'border-transparent text-[#1C1B18] hover:border-[#D6CFC2] hover:bg-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="/sobre/"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/sobre/');
              }}
              className="rounded-xl px-4 py-3 text-base font-semibold text-[#1C1B18] hover:bg-white min-h-[48px] flex items-center"
            >
              Sobre o Projeto
            </a>
            <a
              href="/links/"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/links/');
              }}
              className="mt-2 inline-flex items-center justify-center rounded-xl bg-[#1E4D2B] px-5 py-3 text-base font-bold text-white shadow-sm hover:bg-[#15381F] min-h-[48px]"
            >
              Catálogo Completo de Links
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
