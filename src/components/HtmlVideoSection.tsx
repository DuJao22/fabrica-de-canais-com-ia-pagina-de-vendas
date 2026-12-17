import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Play, Volume2, VolumeX } from 'lucide-react';
import { CHECKOUT_URL, COURSE_STATS } from '../data/courseContent';

export interface VideoHighlightStep {
  label: string;
  title: string;
  description: string;
}

interface HtmlVideoSectionProps {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  videoSrc: string;
  posterSrc?: string;
  steps: VideoHighlightStep[];
  ctaText?: string;
}

export const HtmlVideoSection: React.FC<HtmlVideoSectionProps> = ({
  id,
  eyebrow,
  title,
  subtitle,
  videoSrc,
  posterSrc,
  steps,
  ctaText = `Quero entrar no curso · ${COURSE_STATS.priceFormatted}`,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [hasManualPlay, setHasManualPlay] = useState(false);

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Silent autoplay when entering viewport; pause when leaving viewport
  useEffect(() => {
    const sectionEl = sectionRef.current;
    const videoEl = videoRef.current;
    if (!sectionEl || !videoEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          if (!prefersReducedMotion) {
            videoEl.muted = isMuted;
            videoEl
              .play()
              .then(() => setIsPlaying(true))
              .catch(() => setIsPlaying(false));
          }
        } else {
          videoEl.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(sectionEl);
    return () => observer.disconnect();
  }, [prefersReducedMotion, isMuted]);

  const handleToggleSound = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const nextMuted = !isMuted;
    videoEl.muted = nextMuted;
    setIsMuted(nextMuted);

    if (videoEl.paused) {
      setHasManualPlay(true);
      videoEl
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const handleManualPlay = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    setHasManualPlay(true);
    videoEl.muted = isMuted;
    videoEl
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {});
  };

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-label={title}
      className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
    >
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-10">
        <p className="text-xs sm:text-sm font-medium text-[#6EE7B7] mb-2.5">{eyebrow}</p>
        <h2 className="font-display text-2xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[#F2F7F4] leading-tight">
          {title}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#A7BEB3] leading-relaxed">{subtitle}</p>
      </div>

      {/* 16:9 Responsive Video Frame in Dark Green/Black Theme */}
      <div className="rounded-3xl border border-emerald-400/25 bg-[#050C09] p-3 sm:p-4 lg:p-5 shadow-[0_28px_90px_rgba(16,185,129,0.14)]">
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-[#020705] border border-white/10">
          {/* Subtle ambient emerald backlight inside the 16:9 theater frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(52,211,153,0.14) 0%, rgba(3,8,6,0.92) 68%)',
            }}
          />

          <video
            ref={videoRef}
            src={videoSrc}
            poster={posterSrc}
            controls
            playsInline
            loop
            muted={isMuted}
            preload="metadata"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="relative z-10 w-full h-full object-contain"
          />

          {/* Reduced-motion manual play overlay */}
          {prefersReducedMotion && !isPlaying && !hasManualPlay && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#030806]/80 backdrop-blur-sm p-4 text-center">
              <p className="text-xs sm:text-sm text-[#A7BEB3] mb-3 max-w-md">
                Reprodução automática pausada porque seu dispositivo prefere movimento reduzido.
              </p>
              <button
                type="button"
                onClick={handleManualPlay}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#34D399] text-[#03120B] font-bold text-sm hover:bg-[#6EE7B7] transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Reproduzir vídeo</span>
              </button>
            </div>
          )}
        </div>

        {/* Audio Toggle Bar + Checkout CTA */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleToggleSound}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                isMuted
                  ? 'bg-[#0A1913] border-emerald-400/35 text-[#6EE7B7] hover:border-emerald-400/60'
                  : 'bg-[#07110D] border-white/15 text-[#F2F7F4] hover:border-emerald-400/40'
              }`}
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-4 h-4 text-[#6EE7B7]" aria-hidden="true" />
                  <span>Ativar som</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-[#34D399]" aria-hidden="true" />
                  <span>Som ativado · Silenciar</span>
                </>
              )}
            </button>

            <span className="text-xs text-[#A7BEB3]">
              Reprodução automática silenciosa na tela · Use os controles do player para avançar ou
              pausar
            </span>
          </div>

          <a
            href={CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#34D399] hover:bg-[#6EE7B7] text-[#03120B] text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
          >
            <span>{ctaText}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Descriptive Stages Summary Below Video */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
          {steps.map((step) => (
            <div
              key={step.title}
              className="rounded-xl bg-[#07110D] border border-white/10 p-4"
            >
              <span className="block font-mono-tabular text-[11px] font-semibold text-[#6EE7B7]">
                {step.label}
              </span>
              <h3 className="font-display text-sm sm:text-base font-bold text-[#F2F7F4] mt-1">
                {step.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#A7BEB3] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
