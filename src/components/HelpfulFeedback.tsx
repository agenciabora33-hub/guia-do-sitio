import { useEffect, useState } from 'react';
import { CheckCircle2, ThumbsDown, ThumbsUp } from 'lucide-react';
import {
  buildHelpfulFeedbackKey,
  isValidHelpfulVote,
  type HelpfulVote,
} from '../utils/helpfulFeedback';

interface HelpfulFeedbackProps {
  pagePath: string;
}

export function HelpfulFeedback({ pagePath }: HelpfulFeedbackProps) {
  const [vote, setVote] = useState<HelpfulVote | null>(null);
  const storageKey = buildHelpfulFeedbackKey(pagePath);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const saved = window.localStorage.getItem(storageKey);
      setVote(isValidHelpfulVote(saved) ? saved : null);
    } catch {
      setVote(null);
    }
  }, [storageKey]);

  const handleVote = (choice: HelpfulVote) => {
    setVote(choice);
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(storageKey, choice);
    } catch {
      // Ignore storage quota / privacy mode errors cleanly
    }
  };

  return (
    <aside
      aria-label="Avaliação de utilidade da página"
      className="mx-auto max-w-[760px] rounded-xl border border-[#D6CFC2] bg-[#FAFAF7] px-5 py-4 sm:px-6"
    >
      {vote ? (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-3 text-sm sm:text-base text-[#1C1B18]"
        >
          <p className="inline-flex items-center gap-2 font-semibold text-[#1E4D2B]">
            <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>
              {vote === 'sim'
                ? 'Obrigado pelo seu retorno. Que bom que esta leitura ajudou.'
                : 'Obrigado pelo retorno. Seguimos revisando fichas e alertas para melhorar.'}
            </span>
          </p>
          <button
            type="button"
            onClick={() => handleVote(vote === 'sim' ? 'nao' : 'sim')}
            className="text-sm font-medium text-[#3D3A34] underline underline-offset-4 hover:text-[#1E4D2B] min-h-[44px] px-2 cursor-pointer"
          >
            Alterar resposta
          </button>
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="font-display text-base font-bold text-[#1C1B18]">
            Este conteúdo ajudou você?
          </p>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleVote('sim')}
              className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl border-2 border-[#1E4D2B] bg-white px-4 py-2 text-sm font-bold text-[#1E4D2B] hover:bg-[#1E4D2B] hover:text-white transition-colors min-h-[44px] cursor-pointer"
            >
              <ThumbsUp className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Sim</span>
            </button>
            <button
              type="button"
              onClick={() => handleVote('nao')}
              className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl border-2 border-[#D6CFC2] bg-white px-4 py-2 text-sm font-bold text-[#3D3A34] hover:border-[#C85A17] hover:text-[#C85A17] transition-colors min-h-[44px] cursor-pointer"
            >
              <ThumbsDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Não</span>
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
