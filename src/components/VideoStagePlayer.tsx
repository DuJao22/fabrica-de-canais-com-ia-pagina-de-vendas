import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Pause, Play, RotateCcw } from 'lucide-react';
import { CHECKOUT_URL, COURSE_STATS } from '../data/courseContent';

export interface VideoStage {
  timeRange: string;
  shortLabel: string;
  caption: string;
}

interface VideoStagePlayerProps {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  stages: VideoStage[];
  drawFrame: (
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    elapsedSec: number,
    sceneIndex: number,
    sceneT: number
  ) => void;
  showCtaButton?: boolean;
  ctaText?: string;
}

const TOTAL_DURATION = 30;
const SCENE_DURATION = 5;
const LOGICAL_WIDTH = 1280;
const LOGICAL_HEIGHT = 720;

export const VideoStagePlayer: React.FC<VideoStagePlayerProps> = ({
  id,
  eyebrow,
  title,
  subtitle,
  stages,
  drawFrame,
  showCtaButton = false,
  ctaText = `Quero entrar no curso · ${COURSE_STATS.priceFormatted}`,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const elapsedRef = useRef(0);
  const lastTimestampRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const currentSceneIndex = Math.min(
    stages.length - 1,
    Math.floor((elapsedSec % TOTAL_DURATION) / SCENE_DURATION)
  );

  // Detect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Render single frame onto high-DPI 1280x720 canvas
  const renderAtTime = useCallback(
    (timeSec: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = LOGICAL_WIDTH * dpr;
      const targetH = LOGICAL_HEIGHT * dpr;
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      const safeTime = ((timeSec % TOTAL_DURATION) + TOTAL_DURATION) % TOTAL_DURATION;
      const sceneIdx = Math.min(stages.length - 1, Math.floor(safeTime / SCENE_DURATION));
      const sceneT = (safeTime - sceneIdx * SCENE_DURATION) / SCENE_DURATION;

      drawFrame(ctx, LOGICAL_WIDTH, LOGICAL_HEIGHT, safeTime, sceneIdx, sceneT);
      ctx.restore();
    },
    [drawFrame, stages.length]
  );

  // Initial draw
  useEffect(() => {
    renderAtTime(elapsedRef.current);
  }, [renderAtTime]);

  // Autoplay silently when visible in viewport (unless prefers-reduced-motion)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          if (!prefersReducedMotion) {
            setIsPlaying(true);
          }
        } else {
          setIsPlaying(false);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  // Animation loop
  useEffect(() => {
    if (!isPlaying) {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastTimestampRef.current = null;
      renderAtTime(elapsedRef.current);
      return;
    }

    let lastUiSync = 0;

    const tick = (now: number) => {
      if (lastTimestampRef.current === null) {
        lastTimestampRef.current = now;
      }
      const dt = Math.min(0.1, (now - lastTimestampRef.current) / 1000);
      lastTimestampRef.current = now;

      elapsedRef.current = (elapsedRef.current + dt) % TOTAL_DURATION;
      renderAtTime(elapsedRef.current);

      if (now - lastUiSync > 90) {
        setElapsedSec(elapsedRef.current);
        lastUiSync = now;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastTimestampRef.current = null;
    };
  }, [isPlaying, renderAtTime]);

  const handleTogglePlay = () => {
    setHasInteracted(true);
    setIsPlaying((prev) => !prev);
  };

  const handleRestart = () => {
    setHasInteracted(true);
    elapsedRef.current = 0;
    setElapsedSec(0);
    renderAtTime(0);
    setIsPlaying(true);
  };

  const handleJumpToStage = (stageIndex: number) => {
    setHasInteracted(true);
    const target = stageIndex * SCENE_DURATION + 0.05;
    elapsedRef.current = target;
    setElapsedSec(target);
    renderAtTime(target);
    if (!prefersReducedMotion) {
      setIsPlaying(true);
    }
  };

  const handleSeekBar = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const target = ratio * TOTAL_DURATION;
    setHasInteracted(true);
    elapsedRef.current = target;
    setElapsedSec(target);
    renderAtTime(target);
  };

  const displaySec = Math.min(TOTAL_DURATION, Math.floor(elapsedSec));
  const progressPercent = (elapsedSec / TOTAL_DURATION) * 100;
  const activeStage = stages[currentSceneIndex] || stages[0];

  return (
    <section
      id={id}
      ref={containerRef}
      aria-label={title}
      className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-10">
        <p className="text-xs sm:text-sm font-medium text-[#6EE7B7] mb-2.5">{eyebrow}</p>
        <h2 className="font-display text-2xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[#F2F7F4] leading-tight">
          {title}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#A7BEB3] leading-relaxed">{subtitle}</p>
      </div>

      {/* Video Player Outer Frame */}
      <div className="rounded-3xl border border-emerald-400/25 bg-[#050C09] p-3 sm:p-4 lg:p-5 shadow-[0_28px_90px_rgba(16,185,129,0.14)]">
        {/* 16:9 Responsive Stage */}
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-[#030806] border border-white/10">
          <canvas
            ref={canvasRef}
            className="w-full h-full block"
            aria-label={`Animação ilustrativa: ${activeStage.caption}`}
          />

          {/* Reduced-Motion Manual Play Prompt when paused and user hasn't started yet */}
          {prefersReducedMotion && !isPlaying && !hasInteracted && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#030806]/75 backdrop-blur-sm p-4 text-center">
              <p className="text-xs sm:text-sm text-[#A7BEB3] mb-3 max-w-md">
                Reprodução automática pausada porque seu dispositivo prefere movimento reduzido.
              </p>
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#34D399] text-[#03120B] font-bold text-sm hover:bg-[#6EE7B7] transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Reproduzir apresentação de 30s</span>
              </button>
            </div>
          )}

          {/* Large Portuguese Caption Scrim Overlay */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#020604]/95 via-[#020604]/75 to-transparent pt-10 pb-3 sm:pb-5 px-4 sm:px-7">
            <div className="max-w-4xl mx-auto text-center">
              <span className="inline-block font-mono-tabular text-[10px] sm:text-xs font-semibold text-[#6EE7B7] mb-1">
                {activeStage.timeRange} · {activeStage.shortLabel}
              </span>
              <p className="font-display text-sm sm:text-xl lg:text-2xl font-bold text-[#F2F7F4] leading-snug drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                {activeStage.caption}
              </p>
            </div>
          </div>
        </div>

        {/* Timeline Progress Bar (0 to 30s) */}
        <div className="mt-4 px-1">
          <div
            role="slider"
            tabIndex={0}
            aria-label="Linha do tempo do vídeo de 30 segundos"
            aria-valuemin={0}
            aria-valuemax={TOTAL_DURATION}
            aria-valuenow={displaySec}
            onClick={handleSeekBar}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') {
                const next = Math.min(TOTAL_DURATION - 0.1, elapsedRef.current + 5);
                elapsedRef.current = next;
                setElapsedSec(next);
                renderAtTime(next);
              } else if (e.key === 'ArrowLeft') {
                const prev = Math.max(0, elapsedRef.current - 5);
                elapsedRef.current = prev;
                setElapsedSec(prev);
                renderAtTime(prev);
              }
            }}
            className="relative h-2.5 rounded-full bg-white/10 cursor-pointer overflow-hidden group"
          >
            <div
              className="h-full bg-gradient-to-r from-[#10B981] via-[#34D399] to-[#E5B85C] rounded-full transition-[width] duration-75"
              style={{ width: `${progressPercent}%` }}
            />
            {/* 6 segment dividers */}
            <div aria-hidden="true" className="absolute inset-0 grid grid-cols-6 pointer-events-none">
              {stages.map((st, idx) => (
                <div
                  key={st.timeRange}
                  className={idx < stages.length - 1 ? 'border-r border-[#030806]/80' : ''}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Controls Row: Play/Pause, Restart, Timecode, CTA */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 px-1">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0A1913] border border-emerald-400/25 hover:border-emerald-400/50 text-xs sm:text-sm font-semibold text-[#F2F7F4] transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#6EE7B7]" aria-hidden="true" />
                  <span>Pausar</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-[#34D399] fill-current" aria-hidden="true" />
                  <span>Reproduzir</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#07110D] border border-white/10 hover:border-emerald-400/35 text-xs sm:text-sm font-medium text-[#A7BEB3] hover:text-[#F2F7F4] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reiniciar</span>
            </button>

            <span className="font-mono-tabular text-xs sm:text-sm font-medium text-[#E5B85C] ml-1">
              {displaySec}s / {TOTAL_DURATION}s
            </span>
          </div>

          {showCtaButton && (
            <a
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#34D399] hover:bg-[#6EE7B7] text-[#03120B] text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
            >
              <span>{ctaText}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        {/* 6 Clickable Stage Indicators */}
        <div
          role="group"
          aria-label="Etapas do vídeo"
          className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2"
        >
          {stages.map((stage, idx) => {
            const active = idx === currentSceneIndex;
            return (
              <button
                key={stage.timeRange}
                type="button"
                onClick={() => handleJumpToStage(idx)}
                aria-current={active ? 'step' : undefined}
                className={`text-left rounded-xl px-3 py-2.5 border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0B1F17] border-[#34D399] text-[#F2F7F4]'
                    : 'bg-[#07110D] border-white/10 text-[#A7BEB3] hover:border-emerald-400/30 hover:text-[#F2F7F4]'
                }`}
              >
                <span
                  className={`block font-mono-tabular text-[11px] font-semibold ${
                    active ? 'text-[#6EE7B7]' : 'text-[#728C7F]'
                  }`}
                >
                  {stage.timeRange}
                </span>
                <span className="block text-xs font-medium mt-0.5 truncate">
                  {stage.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
