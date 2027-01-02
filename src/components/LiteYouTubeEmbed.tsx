import React, { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import {
  buildYouTubeEmbedUrl,
  buildYouTubeThumbnailUrl,
  extractYouTubeVideoId,
} from '../utils/youtube.ts';

interface LiteYouTubeEmbedProps {
  videoUrl: string;
  title: string;
  productLabel: string;
  heading?: string;
  caption?: string;
  playButtonLabel?: string;
}

export const LiteYouTubeEmbed: React.FC<LiteYouTubeEmbedProps> = ({
  videoUrl,
  title,
  productLabel,
  heading = 'Assista à análise completa do anúncio em vídeo',
  caption,
  playButtonLabel,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoId = extractYouTubeVideoId(videoUrl);

  if (!videoId) return null;

  const thumbnailUrl = buildYouTubeThumbnailUrl(videoId, 'hqdefault');
  const embedUrl = buildYouTubeEmbedUrl(videoId, true);

  return (
    <section
      aria-labelledby="video-analise-heading"
      className="rounded-2xl border border-[#E6E6DF] bg-white p-6 sm:p-8 space-y-4"
    >
      <div className="space-y-1.5">
        <h2
          id="video-analise-heading"
          className="font-display text-xl font-extrabold text-[#1C1B18] sm:text-2xl"
        >
          {heading}
        </h2>
        <p className="text-sm leading-relaxed text-[#4A4E47] sm:text-[15px]">
          {caption ?? (
            <>
              Vídeo do canal oficial <strong className="text-[#1C1B18]">@Guia-Do-Sítio</strong>{' '}
              percorrendo ficha técnica, reputação do vendedor e avaliações reais no Mercado Livre.
            </>
          )}
        </p>
      </div>

      <div className="mx-auto w-full max-w-[760px] space-y-3">
        <div className="aspect-video w-full overflow-hidden rounded-2xl border border-[#E6E6DF] bg-[#1C1B18] shadow-xs">
          {isPlaying ? (
            <iframe
              src={embedUrl}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
              className="h-full w-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              aria-label={playButtonLabel ?? `Reproduzir vídeo de análise da ${productLabel}`}
              className="group relative block h-full w-full cursor-pointer overflow-hidden bg-[#1C1B18] text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1E4D2B]/40"
            >
              <img
                src={thumbnailUrl}
                alt={`Vídeo de análise da ${productLabel} no canal Guia do Sítio`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-transparent transition-colors group-hover:bg-black/25"
              />
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 flex h-16 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-[#C85A17] text-white shadow-lg transition-transform duration-200 group-hover:scale-105 sm:h-[72px] sm:w-24"
              >
                <Play className="ml-1 h-8 w-8 fill-white sm:h-9 sm:w-9" />
              </span>
            </button>
          )}
        </div>

        <p className="text-sm">
          <a
            href={videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-[#1E4D2B] underline decoration-[#1E4D2B]/40 underline-offset-4 hover:text-[#15371E]"
          >
            <span>Assistir diretamente no YouTube (@Guia-Do-Sítio)</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </p>
      </div>
    </section>
  );
};
