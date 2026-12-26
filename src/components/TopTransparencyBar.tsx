export const TOP_TRANSPARENCY_TEXT =
  'Links deste site podem gerar comissão ao Guia do Sítio, sem custo extra para você.';

export function TopTransparencyBar() {
  return (
    <div
      role="region"
      aria-label="Aviso de transparência"
      className="w-full border-b border-[#E6E6DF] bg-[#F2F2EC] text-[#4A4E47]"
    >
      <div className="mx-auto flex min-h-[30px] max-w-7xl items-center justify-center px-4 py-1.5 sm:px-6 text-center text-xs leading-[1.35]">
        {TOP_TRANSPARENCY_TEXT}
      </div>
    </div>
  );
}
