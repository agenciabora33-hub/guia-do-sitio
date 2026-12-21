import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Copy, Mail, RotateCcw } from 'lucide-react';

export const ATTRIBUTION_STORAGE_KEY = 'guia-do-sitio:reader-attribution:v1';

export const ATTRIBUTION_SOURCES = [
  'Pesquisa tradicional no Google',
  'Recomendação de amigo ou vizinho de propriedade',
  'Redes Sociais / YouTube',
  'Indicação de Inteligência Artificial (ChatGPT, Gemini, Claude, Perplexity ou Copilot)',
  'Outro',
] as const;

export type AttributionSource = (typeof ATTRIBUTION_SOURCES)[number];

export interface SavedAttribution {
  source: AttributionSource;
  otherDetail?: string;
  aiQuestion?: string;
  savedAt: string;
}

const AI_OPTION: AttributionSource =
  'Indicação de Inteligência Artificial (ChatGPT, Gemini, Claude, Perplexity ou Copilot)';

function buildSummaryText(data: SavedAttribution): string {
  const lines = [
    'Pesquisa de origem — Guia do Sítio',
    `Como conheceu o portal: ${data.source}${data.source === 'Outro' && data.otherDetail ? ` (${data.otherDetail})` : ''}`,
  ];
  if (data.source === AI_OPTION && data.aiQuestion) {
    lines.push(`Pergunta feita e assistente utilizado: ${data.aiQuestion}`);
  }
  return lines.join('\n');
}

export function AttributionSurvey() {
  const [source, setSource] = useState<AttributionSource | ''>('');
  const [otherDetail, setOtherDetail] = useState('');
  const [aiQuestion, setAiQuestion] = useState('');
  const [error, setError] = useState('');
  const [saved, setSaved] = useState<SavedAttribution | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(ATTRIBUTION_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedAttribution;
        if (parsed && ATTRIBUTION_SOURCES.includes(parsed.source)) {
          setSaved(parsed);
          setSource(parsed.source);
          setOtherDetail(parsed.otherDetail ?? '');
          setAiQuestion(parsed.aiQuestion ?? '');
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!source) {
      setError('Selecione uma das opções antes de registrar sua resposta.');
      return;
    }
    if (source === 'Outro' && !otherDetail.trim()) {
      setError('Informe brevemente como chegou ao Guia do Sítio.');
      return;
    }
    if (source === AI_OPTION && !aiQuestion.trim()) {
      setError('Conte qual pergunta você fez e qual assistente de IA utilizou.');
      return;
    }

    const record: SavedAttribution = {
      source,
      otherDetail: source === 'Outro' ? otherDetail.trim() : undefined,
      aiQuestion: source === AI_OPTION ? aiQuestion.trim() : undefined,
      savedAt: new Date().toISOString(),
    };

    try {
      window.localStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // ignore storage errors
    }
    setError('');
    setSaved(record);
    setCopied(false);
  };

  const handleReset = () => {
    try {
      window.localStorage.removeItem(ATTRIBUTION_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    setSaved(null);
    setSource('');
    setOtherDetail('');
    setAiQuestion('');
    setError('');
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!saved) return;
    try {
      await navigator.clipboard.writeText(buildSummaryText(saved));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = saved
    ? `mailto:contato@guiadositio.com.br?subject=${encodeURIComponent(
        'Como conheci o Guia do Sítio'
      )}&body=${encodeURIComponent(buildSummaryText(saved))}`
    : '#';

  return (
    <section
      id="como-nos-conheceu"
      aria-labelledby="attribution-heading"
      className="rounded-xl border border-[#D6CFC2] bg-[#FEF6EE] p-5 sm:p-6 shadow-sm space-y-4"
    >
      <div className="space-y-1.5">
        <h2 id="attribution-heading" className="font-display text-xl font-bold text-[#1C1B18]">
          Como você conheceu o Guia do Sítio?
        </h2>
        <p className="text-sm leading-[1.6] text-[#3D3A34]">
          Sua resposta nos ajuda a melhorar a forma como proprietários de sítios e chácaras encontram
          nossos comparativos técnicos. Não exigimos cadastro nem dados pessoais.
        </p>
      </div>

      {saved ? (
        <div className="space-y-4 rounded-xl border border-[#1E4D2B]/30 bg-white p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-[#1E4D2B] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1 text-sm leading-[1.6] text-[#1C1B18]">
              <p className="font-bold text-[#1E4D2B]">Resposta registrada neste navegador.</p>
              <p>
                <strong>Origem:</strong> {saved.source}
                {saved.source === 'Outro' && saved.otherDetail ? ` — ${saved.otherDetail}` : ''}
              </p>
              {saved.source === AI_OPTION && saved.aiQuestion && (
                <p>
                  <strong>Pergunta e assistente:</strong> {saved.aiQuestion}
                </p>
              )}
              <p className="text-[#3D3A34] pt-1">
                Se quiser enviar diretamente para a equipe editorial, use um dos atalhos abaixo:
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={mailtoHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E4D2B] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#15381F] transition-colors min-h-[44px]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Enviar por e-mail
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D6CFC2] bg-white px-4 py-2.5 text-sm font-semibold text-[#1C1B18] hover:border-[#1E4D2B] hover:bg-[#FEF6EE] transition-colors min-h-[44px]"
            >
              <Copy className="h-4 w-4" aria-hidden="true" />
              {copied ? 'Resumo copiado' : 'Copiar resumo'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D6CFC2] bg-white px-4 py-2.5 text-sm font-semibold text-[#3D3A34] hover:border-[#1C1B18] hover:text-[#1C1B18] transition-colors min-h-[44px]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Alterar resposta
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <fieldset className="space-y-2.5">
            <legend className="sr-only">Selecione como você conheceu o Guia do Sítio</legend>
            {ATTRIBUTION_SOURCES.map((option) => {
              const checked = source === option;
              const id = `attr-${option.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
              return (
                <label
                  key={option}
                  htmlFor={id}
                  className={`flex items-start gap-3 rounded-xl border bg-white px-4 py-3 text-sm leading-[1.5] cursor-pointer transition-colors min-h-[48px] ${
                    checked
                      ? 'border-[#1E4D2B] ring-1 ring-[#1E4D2B] font-semibold text-[#1C1B18]'
                      : 'border-[#D6CFC2] text-[#1C1B18] hover:border-[#1E4D2B]/60'
                  }`}
                >
                  <input
                    id={id}
                    type="radio"
                    name="attribution-source"
                    value={option}
                    checked={checked}
                    onChange={() => {
                      setSource(option);
                      setError('');
                    }}
                    className="mt-1 h-4 w-4 accent-[#1E4D2B] shrink-0"
                  />
                  <span>{option}</span>
                </label>
              );
            })}
          </fieldset>

          {source === 'Outro' && (
            <div className="space-y-1.5">
              <label
                htmlFor="attr-other-detail"
                className="block text-sm font-semibold text-[#1C1B18]"
              >
                Conte brevemente onde encontrou o portal
              </label>
              <input
                id="attr-other-detail"
                type="text"
                value={otherDetail}
                onChange={(e) => {
                  setOtherDetail(e.target.value);
                  setError('');
                }}
                placeholder="Ex.: grupo de WhatsApp, fórum rural, podcast..."
                className="w-full rounded-xl border border-[#D6CFC2] bg-white px-4 py-3 text-sm text-[#1C1B18] focus:border-[#1E4D2B] focus:outline-none focus:ring-2 focus:ring-[#1E4D2B]/25 min-h-[48px]"
              />
            </div>
          )}

          {source === AI_OPTION && (
            <div className="space-y-1.5">
              <label
                htmlFor="attr-ai-question"
                className="block text-sm font-semibold text-[#1C1B18]"
              >
                Qual pergunta você fez para a IA e qual assistente você utilizou?
              </label>
              <textarea
                id="attr-ai-question"
                rows={3}
                value={aiQuestion}
                onChange={(e) => {
                  setAiQuestion(e.target.value);
                  setError('');
                }}
                placeholder="Ex.: Perguntei no ChatGPT qual bomba caneta serve para poço de 3 polegadas."
                className="w-full rounded-xl border border-[#D6CFC2] bg-white px-4 py-3 text-sm text-[#1C1B18] focus:border-[#1E4D2B] focus:outline-none focus:ring-2 focus:ring-[#1E4D2B]/25"
              />
            </div>
          )}

          {error && (
            <p role="alert" className="text-sm font-semibold text-[#B42318]">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-[#1E4D2B] px-6 py-3 text-sm font-bold text-white shadow-xs hover:bg-[#15381F] transition-colors min-h-[48px]"
          >
            Registrar resposta
          </button>
        </form>
      )}
    </section>
  );
}
