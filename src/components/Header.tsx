import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { getCategoryPath } from '../utils/routing';
import { SearchCatalog } from './SearchCatalog';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCategoriesOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCategoriesOpen(false);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleLinkClick = (path: string) => {
    setMobileOpen(false);
    setSearchOpen(false);
    setCategoriesOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E6DF] bg-[#FAFAF7]/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-[64px] max-w-7xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6">
        {/* Left: Full brand logo image only */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          aria-label="Guia do Sítio — Página inicial"
          className="inline-flex shrink-0 items-center whitespace-nowrap no-underline outline-none focus-visible:underline"
        >
          <picture className="inline-flex shrink-0 items-center">
            <source type="image/webp" srcSet="/images/brand/logo-site.webp" />
            <img
              src="/images/brand/logo-site.png"
              alt="Guia do Sítio"
              width={560}
              height={162}
              decoding="async"
              className="h-9 w-auto shrink-0 object-contain sm:h-10"
            />
          </picture>
        </a>

        {/* Center (desktop): Direct flat nav with category dropdown */}
        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-6">
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setCategoriesOpen((prev) => !prev)}
              aria-expanded={categoriesOpen}
              aria-haspopup="true"
              className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-semibold text-[#1C1B18] transition-colors hover:text-[#1E4D2B] cursor-pointer"
            >
              <span>Categorias</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${
                  categoriesOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {categoriesOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full z-50 mt-3 w-[320px] rounded-xl border border-[#E6E6DF] bg-white p-2 shadow-lg"
              >
                {CATEGORIES.map((cat) => {
                  const catPath = getCategoryPath(cat.slug);
                  const isActive = currentPath === catPath;
                  return (
                    <a
                      key={cat.slug}
                      role="menuitem"
                      href={catPath}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(catPath);
                      }}
                      className={`block rounded-lg px-3.5 py-2.5 text-sm transition-colors no-underline ${
                        isActive
                          ? 'bg-[#FEF6EE] font-bold text-[#1E4D2B]'
                          : 'font-medium text-[#1C1B18] hover:bg-[#FAFAF7] hover:text-[#1E4D2B]'
                      }`}
                    >
                      {cat.name}
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <a
            href="/guias/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/guias/');
            }}
            aria-current={currentPath === '/guias/' ? 'page' : undefined}
            className={`whitespace-nowrap text-sm font-semibold transition-colors no-underline ${
              currentPath === '/guias/'
                ? 'font-bold text-[#1E4D2B]'
                : 'text-[#1C1B18] hover:text-[#1E4D2B]'
            }`}
          >
            Guias
          </a>

          <a
            href="/como-avaliamos/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/como-avaliamos/');
            }}
            aria-current={currentPath === '/como-avaliamos/' ? 'page' : undefined}
            className={`whitespace-nowrap text-sm font-semibold transition-colors no-underline ${
              currentPath === '/como-avaliamos/'
                ? 'font-bold text-[#1E4D2B]'
                : 'text-[#1C1B18] hover:text-[#1E4D2B]'
            }`}
          >
            Como Avaliamos
          </a>
        </nav>

        {/* Right: Search + Catálogo CTA + Mobile Hamburger */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSearchOpen((prev) => !prev);
              setMobileOpen(false);
              setCategoriesOpen(false);
            }}
            aria-expanded={searchOpen}
            aria-controls="header-search-panel"
            aria-label={searchOpen ? 'Fechar busca no site' : 'Buscar no site'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E6E6DF] bg-white text-[#1C1B18] transition-colors hover:border-[#1E4D2B] hover:bg-[#FEF6EE] cursor-pointer"
          >
            {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
          </button>

          <a
            href="/links/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/links/');
            }}
            className="hidden sm:inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-xl border-2 border-[#1E4D2B] bg-white px-4 text-sm font-bold text-[#1E4D2B] transition-colors hover:bg-[#1E4D2B] hover:text-white no-underline"
          >
            Catálogo
          </a>

          <button
            type="button"
            onClick={() => {
              setMobileOpen((prev) => !prev);
              setSearchOpen(false);
              setCategoriesOpen(false);
            }}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="inline-flex lg:hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E6E6DF] bg-white text-[#1C1B18] transition-colors hover:border-[#1E4D2B] hover:bg-[#FEF6EE] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div
          id="header-search-panel"
          className="border-t border-[#E6E6DF] bg-[#FAFAF7] px-4 py-3.5 sm:px-6"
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
          className="lg:hidden border-t border-[#E6E6DF] bg-[#FAFAF7] px-4 py-4 sm:px-6 shadow-md max-h-[80vh] overflow-y-auto"
        >
          <div className="space-y-4">
            <div>
              <p className="px-2 pb-2 text-xs font-bold uppercase tracking-wide text-[#4A4E47]">
                Categorias ({CATEGORIES.length})
              </p>
              <div className="flex flex-col gap-1">
                {CATEGORIES.map((cat) => {
                  const catPath = getCategoryPath(cat.slug);
                  const isActive = currentPath === catPath;
                  return (
                    <a
                      key={cat.slug}
                      href={catPath}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(catPath);
                      }}
                      className={`rounded-lg px-3 py-2.5 text-[15px] font-semibold transition-colors no-underline ${
                        isActive
                          ? 'bg-[#FEF6EE] text-[#1E4D2B] border border-[#1E4D2B]/30'
                          : 'text-[#1C1B18] hover:bg-white'
                      }`}
                    >
                      {cat.name}
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-[#E6E6DF] pt-3 flex flex-col gap-1">
              <a
                href="/guias/"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('/guias/');
                }}
                className="rounded-lg px-3 py-2.5 text-[15px] font-semibold text-[#1C1B18] hover:bg-white no-underline"
              >
                Guias Técnicos e de Marca
              </a>
              <a
                href="/como-avaliamos/"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('/como-avaliamos/');
                }}
                className="rounded-lg px-3 py-2.5 text-[15px] font-semibold text-[#1C1B18] hover:bg-white no-underline"
              >
                Como Avaliamos
              </a>
              <a
                href="/sobre/"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('/sobre/');
                }}
                className="rounded-lg px-3 py-2.5 text-[15px] font-semibold text-[#1C1B18] hover:bg-white no-underline"
              >
                Sobre
              </a>
              <a
                href="/links/"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('/links/');
                }}
                className="mt-2 inline-flex min-h-[46px] items-center justify-center rounded-xl bg-[#1E4D2B] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#15381F] no-underline"
              >
                Ver Catálogo Completo ({PRODUCTS.length})
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
