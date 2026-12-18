import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LogoMark } from './LogoMark';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const NAV_LINKS = [
  { label: 'Manutenção', path: '/manutencao/' },
  { label: 'Pulverização', path: '/pulverizacao/' },
  { label: 'Água', path: '/agua-irrigacao/' },
  { label: 'Cerca e Energia', path: '/cerca-energia/' },
  { label: 'Metodologia', path: '/como-avaliamos/' },
];

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E2D8] bg-[#FAFAF7]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-2 sm:px-6">
        {/* Zone 1: Single-line Brand wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E4D2B] rounded-md"
        >
          <LogoMark />
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-6">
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
                className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 underline-offset-8 ${
                  isActive
                    ? 'text-[#1E4D2B] underline decoration-[#C85A17] decoration-2'
                    : 'text-[#57544D] hover:text-[#1E4D2B] hover:underline decoration-[#1E4D2B]/30'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 secondary catalog link + mobile drawer button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/links/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/links/');
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-lg border border-[#D6CFC2] bg-white px-3.5 py-1.5 text-sm font-medium text-[#1E4D2B] transition-colors duration-150 hover:border-[#1E4D2B] hover:bg-[#FEF6EE] whitespace-nowrap shrink-0 min-h-[38px]"
          >
            Catálogo de Links
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="inline-flex lg:hidden items-center justify-center rounded-lg border border-[#E6E2D8] bg-white p-2 text-[#1C1B18] hover:bg-[#FEF6EE] min-h-[44px] min-w-[44px]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Menu móvel"
          className="lg:hidden border-t border-[#E6E2D8] bg-[#FAFAF7] px-4 py-4 sm:px-6"
        >
          <div className="flex flex-col gap-1">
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
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'bg-[#FEF6EE] text-[#1E4D2B]'
                      : 'text-[#1C1B18] hover:bg-[#FEF6EE]'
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
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#1C1B18] hover:bg-[#FEF6EE]"
            >
              Sobre o Projeto
            </a>
            <a
              href="/links/"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/links/');
              }}
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-[#1E4D2B] px-4 py-3 text-sm font-medium text-white"
            >
              Catálogo de Links
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
