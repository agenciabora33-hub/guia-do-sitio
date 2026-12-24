import { useState } from 'react';
import { ArrowUp, Compass, Layers, List, X } from 'lucide-react';
import { PILLARS } from '../utils/links';

export interface MobileGuideIndexItem {
  label: string;
  href: string;
}

interface MobileGuideBarProps {
  itemCount: number;
  itemsTargetHref: string;
  indexItems: MobileGuideIndexItem[];
  onNavigate: (path: string) => void;
}

export function MobileGuideBar({
  itemCount,
  itemsTargetHref,
  indexItems,
  onNavigate,
}: MobileGuideBarProps) {
  const [drawer, setDrawer] = useState<'index' | 'menu' | null>(null);

  const scrollToTop = () => {
    setDrawer(null);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const jumpToHash = (href: string) => {
    setDrawer(null);
    if (typeof document !== 'undefined' && href.startsWith('#')) {
      const target = document.getElementById(href.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    if (typeof window !== 'undefined') {
      window.location.hash = href;
    }
  };

  return (
    <>
      {drawer && (
        <div
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          aria-hidden="true"
          onClick={() => setDrawer(null)}
        />
      )}

      {drawer && (
        <div
          role="dialog"
          aria-label={drawer === 'index' ? 'Índice desta página' : 'Menu de pilares'}
          className="fixed bottom-[64px] left-0 right-0 z-50 border-t border-[#D6CFC2] bg-white px-4 py-4 shadow-lg lg:hidden max-h-[65vh] overflow-y-auto"
        >
          <div className="mb-3 flex items-center justify-between">
            <p className="font-display text-base font-bold text-[#1C1B18]">
              {drawer === 'index' ? 'Ir para seção' : 'Navegar pelo Guia do Sítio'}
            </p>
            <button
              type="button"
              aria-label="Fechar painel"
              onClick={() => setDrawer(null)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D6CFC2] text-[#1C1B18] cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {drawer === 'index' ? (
            <ul className="space-y-1.5">
              {indexItems.map((item) => (
                <li key={item.href}>
                  <button
                    type="button"
                    onClick={() => jumpToHash(item.href)}
                    className="w-full rounded-xl border border-[#D6CFC2] bg-[#FAFAF7] px-4 py-3 text-left text-sm font-semibold text-[#1E4D2B] min-h-[44px] cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="space-y-1.5">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    setDrawer(null);
                    onNavigate('/');
                  }}
                  className="block rounded-xl border border-[#D6CFC2] bg-[#FAFAF7] px-4 py-3 text-sm font-semibold text-[#1C1B18] no-underline min-h-[44px]"
                >
                  Página inicial
                </a>
              </li>
              {PILLARS.map((pillar) => (
                <li key={pillar.id}>
                  <a
                    href={pillar.path}
                    onClick={(e) => {
                      e.preventDefault();
                      setDrawer(null);
                      onNavigate(pillar.path);
                    }}
                    className="block rounded-xl border border-[#D6CFC2] bg-white px-4 py-3 text-sm font-semibold text-[#1E4D2B] no-underline min-h-[44px]"
                  >
                    {pillar.shortTitle}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/links/"
                  onClick={(e) => {
                    e.preventDefault();
                    setDrawer(null);
                    onNavigate('/links/');
                  }}
                  className="block rounded-xl bg-[#1E4D2B] px-4 py-3 text-center text-sm font-bold text-white no-underline min-h-[44px]"
                >
                  Ver catálogo completo
                </a>
              </li>
            </ul>
          )}
        </div>
      )}

      <nav
        aria-label="Atalhos rápidos do guia"
        className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-4 border-t border-[#D6CFC2] bg-white/95 backdrop-blur-md lg:hidden"
      >
        <button
          type="button"
          onClick={scrollToTop}
          className="flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-semibold text-[#1C1B18] hover:text-[#1E4D2B] min-h-[56px] cursor-pointer"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
          <span>Topo</span>
        </button>

        <button
          type="button"
          onClick={() => jumpToHash(itemsTargetHref)}
          className="flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-semibold text-[#1E4D2B] min-h-[56px] cursor-pointer tabular-nums"
        >
          <Layers className="h-4 w-4" aria-hidden="true" />
          <span>{itemCount} Itens</span>
        </button>

        <button
          type="button"
          aria-expanded={drawer === 'index'}
          onClick={() => setDrawer((prev) => (prev === 'index' ? null : 'index'))}
          className="flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-semibold text-[#1C1B18] hover:text-[#1E4D2B] min-h-[56px] cursor-pointer"
        >
          <List className="h-4 w-4" aria-hidden="true" />
          <span>Índice</span>
        </button>

        <button
          type="button"
          aria-expanded={drawer === 'menu'}
          onClick={() => setDrawer((prev) => (prev === 'menu' ? null : 'menu'))}
          className="flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-semibold text-[#1C1B18] hover:text-[#1E4D2B] min-h-[56px] cursor-pointer"
        >
          <Compass className="h-4 w-4" aria-hidden="true" />
          <span>Menu</span>
        </button>
      </nav>
    </>
  );
}
