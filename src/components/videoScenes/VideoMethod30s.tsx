import React, { useCallback } from 'react';
import { VideoStage, VideoStagePlayer } from '../VideoStagePlayer';
import {
  clamp01,
  drawBackdrop,
  drawCursor,
  drawGlassPanel,
  drawProgressBar,
  drawRoundedRect,
  drawTopSceneBadge,
  easeOutCubic,
} from './videoCanvasHelpers';

const STAGES: VideoStage[] = [
  {
    timeRange: '0–5s',
    shortLabel: 'Nicho e tema',
    caption: 'Etapa 1: Escolha o nicho, o tema do canal e os produtos com critério',
  },
  {
    timeRange: '5–10s',
    shortLabel: 'Roteiro com IA',
    caption: 'Etapa 2: Transforme o produto em roteiro estruturado com IA e Muse',
  },
  {
    timeRange: '10–15s',
    shortLabel: 'Voz e movimento',
    caption: 'Etapa 3: Gere narração e combine cenas visuais em movimento',
  },
  {
    timeRange: '15–20s',
    shortLabel: 'Edição e miniatura',
    caption: 'Etapa 4: Edite com agilidade e finalize a miniatura de destaque',
  },
  {
    timeRange: '20–25s',
    shortLabel: 'Rotina e publicação',
    caption: 'Etapa 5: Distribua nos canais e mantenha a rotina organizada',
  },
  {
    timeRange: '25–30s',
    shortLabel: '14 módulos / 49 aulas',
    caption: 'Etapa 6: 14 módulos e 49 aulas passo a passo por R$ 19,97',
  },
];

export const VideoMethod30s: React.FC = () => {
  const drawFrame = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      w: number,
      h: number,
      elapsed: number,
      sceneIndex: number,
      sceneT: number
    ) => {
      drawBackdrop(ctx, w, h, elapsed, 2.1);
      const timeLabel = `${Math.min(30, Math.floor(elapsed))}s / 30s`;

      // SCENE 0 (0–5s): Escolha do nicho / tema
      if (sceneIndex === 0) {
        drawTopSceneBadge(ctx, 'ETAPA 01', 'Escolha do nicho e tema', timeLabel);

        const niches = [
          { title: 'Casa & Organização', sub: 'Achadinhos visuais do dia a dia' },
          { title: 'Tecnologia & Setup', sub: 'Comparativos e guias de escolha' },
          { title: 'Cozinha Prática', sub: 'Demonstrações rápidas em vídeo' },
        ];

        drawGlassPanel(ctx, 84, 108, 520, 434, 22, false);
        ctx.fillStyle = '#6EE7B7';
        ctx.font = '600 14px "JetBrains Mono", monospace';
        ctx.fillText('1. SELECIONE O TEMA DO CANAL', 116, 148);

        niches.forEach((niche, idx) => {
          const active = idx === 0 && sceneT > 0.35;
          const ny = 178 + idx * 112;
          drawGlassPanel(ctx, 114, ny, 460, 92, 16, active);

          ctx.fillStyle = active ? '#6EE7B7' : '#F2F7F4';
          ctx.font = '700 20px "Bricolage Grotesque", sans-serif';
          ctx.fillText(niche.title, 140, ny + 40);

          ctx.fillStyle = '#A7BEB3';
          ctx.font = '400 14px "Plus Jakarta Sans", sans-serif';
          ctx.fillText(niche.sub, 140, ny + 68);
        });

        // Right: Connected affiliate ecosystems popping in
        drawGlassPanel(ctx, 636, 108, 560, 434, 22, true);
        ctx.fillStyle = '#6EE7B7';
        ctx.font = '600 14px "JetBrains Mono", monospace';
        ctx.fillText('VITRINES CONECTADAS AO TEMA', 668, 148);

        const hubs = ['TikTok Shop', 'Shopee Afiliados', 'Mercado Livre Afiliados'];
        hubs.forEach((hub, i) => {
          const t = easeOutCubic(clamp01((sceneT - (0.28 + i * 0.16)) * 3.2));
          const hy = 182 + i * 110 + (1 - t) * 20;
          ctx.save();
          ctx.globalAlpha = t;
          drawGlassPanel(ctx, 668, hy, 496, 86, 16, true);
          ctx.fillStyle = '#F2F7F4';
          ctx.font = '700 20px "Bricolage Grotesque", sans-serif';
          ctx.fillText(hub, 694, hy + 38);
          drawProgressBar(ctx, 694, hy + 56, 444, 7, t, '#34D399');
          ctx.restore();
        });

        drawCursor(
          ctx,
          360 - easeOutCubic(clamp01(sceneT * 2)) * 40,
          240 - Math.sin(sceneT * Math.PI) * 35,
          sceneT > 0.35 ? clamp01((sceneT - 0.35) * 4) : 0
        );
      }

      // SCENE 1 (5–10s): Roteiro com IA
      else if (sceneIndex === 1) {
        drawTopSceneBadge(ctx, 'ETAPA 02', 'Roteiro estruturado com IA', timeLabel);

        // Input card on left -> Muse processor center -> Structured beats right
        drawGlassPanel(ctx, 76, 154, 260, 310, 20, false);
        ctx.fillStyle = '#A7BEB3';
        ctx.font = '600 13px "JetBrains Mono", monospace';
        ctx.fillText('PRODUTO MINERADO', 102, 196);
        ctx.fillStyle = '#F2F7F4';
        ctx.font = '700 20px "Bricolage Grotesque", sans-serif';
        ctx.fillText('Organizador Modular', 102, 238);
        ctx.fillStyle = '#A7BEB3';
        ctx.font = '400 14px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('· Ficha técnica', 102, 286);
        ctx.fillText('· Uso no dia a dia', 102, 316);
        ctx.fillText('· Pontos de atenção', 102, 346);

        // Animated flowing arrow dots
        for (let d = 0; d < 5; d++) {
          const dx = 354 + ((d * 22 + elapsed * 70) % 100);
          ctx.beginPath();
          ctx.arc(dx, 308, 4, 0, Math.PI * 2);
          ctx.fillStyle = '#34D399';
          ctx.fill();
        }

        // Center spinning ring Muse node
        ctx.save();
        ctx.translate(544, 308);
        ctx.rotate(elapsed * 2.4);
        ctx.beginPath();
        ctx.arc(0, 0, 58, 0, Math.PI * 1.45);
        ctx.strokeStyle = '#34D399';
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = '#F2F7F4';
        ctx.font = '700 20px "Bricolage Grotesque", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MUSE', 544, 315);
        ctx.textAlign = 'left';

        // Right: 3 Structured Beats typing out
        drawGlassPanel(ctx, 640, 108, 560, 434, 22, true);
        ctx.fillStyle = '#6EE7B7';
        ctx.font = '600 14px "JetBrains Mono", monospace';
        ctx.fillText('ROTEIRO PRONTO EM 3 BLOCOS', 672, 148);

        const beats = [
          { label: '01. GANCHO (0–3s)', copy: 'Quem tem mesa pequena precisa ver esse encaixe.' },
          { label: '02. CORPO (3–24s)', copy: 'Mostra medidas reais, material e montagem rápida.' },
          { label: '03. FECHAMENTO (24–32s)', copy: 'Direciona para o link organizado na descrição.' },
        ];

        beats.forEach((b, i) => {
          const bt = clamp01((sceneT - i * 0.22) * 3);
          const by = 178 + i * 112;
          drawGlassPanel(ctx, 672, by, 496, 94, 14, bt > 0.2);
          ctx.fillStyle = '#E5B85C';
          ctx.font = '600 12px "JetBrains Mono", monospace';
          ctx.fillText(b.label, 694, by + 30);

          const chars = Math.floor(b.copy.length * bt);
          ctx.fillStyle = '#F2F7F4';
          ctx.font = '500 16px "Plus Jakarta Sans", sans-serif';
          ctx.fillText(b.copy.slice(0, chars), 694, by + 62);
        });
      }

      // SCENE 2 (10–15s): Voz e imagens em movimento
      else if (sceneIndex === 2) {
        drawTopSceneBadge(ctx, 'ETAPA 03', 'Voz e cenas em movimento', timeLabel);

        // Left: Continuous sliding storyboard frames inside a preview reel
        drawGlassPanel(ctx, 110, 108, 420, 436, 24, true);
        ctx.save();
        drawRoundedRect(ctx, 130, 128, 380, 396, 18);
        ctx.clip();
        ctx.fillStyle = '#040B08';
        ctx.fillRect(130, 128, 380, 396);

        const slideOffset = (sceneT * 380) % 380;
        for (let f = -1; f <= 1; f++) {
          const fx = 160 + f * 340 - slideOffset * 0.9;
          drawGlassPanel(ctx, fx, 178, 300, 240, 18, true);
          ctx.fillStyle = '#6EE7B7';
          ctx.font = '600 13px "JetBrains Mono", monospace';
          ctx.fillText(`CENA EM MOVIMENTO`, fx + 24, 224);
          ctx.fillStyle = '#F2F7F4';
          ctx.font = '700 22px "Bricolage Grotesque", sans-serif';
          ctx.fillText('Tomada visual dinâmica', fx + 24, 266);
          drawProgressBar(ctx, fx + 24, 360, 252, 8, (elapsed * 0.4) % 1, '#34D399');
        }
        ctx.restore();

        // Right: Voice synthesis waves & scene sync markers
        drawGlassPanel(ctx, 566, 108, 630, 436, 22, false);
        ctx.fillStyle = '#6EE7B7';
        ctx.font = '600 14px "JetBrains Mono", monospace';
        ctx.fillText('SINCRONIA DE VOZ + CENAS', 600, 148);

        for (let i = 0; i < 36; i++) {
          const bx = 600 + i * 15.5;
          const val = 18 + Math.abs(Math.sin(elapsed * 7 + i * 0.48)) * 96;
          ctx.fillStyle = i / 36 <= sceneT ? '#34D399' : 'rgba(110, 231, 183, 0.2)';
          drawRoundedRect(ctx, bx, 275 - val / 2, 9, val, 4.5);
          ctx.fill();
        }

        const tags = ['01. Abertura com ritmo', '02. Transição limpa', '03. Legenda legível'];
        tags.forEach((tag, idx) => {
          const tx = 600 + idx * 190;
          const active = sceneT >= idx * 0.3;
          drawGlassPanel(ctx, tx, 405, 176, 86, 14, active);
          ctx.fillStyle = active ? '#6EE7B7' : '#728C7F';
          ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
          ctx.fillText(tag, tx + 16, 454);
        });
      }

      // SCENE 3 (15–20s): Edição e miniatura
      else if (sceneIndex === 3) {
        drawTopSceneBadge(ctx, 'ETAPA 04', 'Edição e miniatura', timeLabel);

        // Left: Compact NLE timeline trimming clips
        drawGlassPanel(ctx, 84, 108, 610, 434, 22, false);
        ctx.fillStyle = '#6EE7B7';
        ctx.font = '600 14px "JetBrains Mono", monospace';
        ctx.fillText('AJUSTE DE CORTES E RITMO', 116, 148);

        const trimShift = Math.sin(sceneT * Math.PI) * 26;
        drawGlassPanel(ctx, 116, 186, 250 - trimShift * 0.4, 72, 12, true);
        ctx.fillStyle = '#F2F7F4';
        ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('Corte 01 · Abertura', 134, 228);

        drawGlassPanel(ctx, 378 - trimShift * 0.4, 186, 280, 72, 12, false);
        ctx.fillStyle = '#F2F7F4';
        ctx.fillText('Corte 02 · Demonstração', 396 - trimShift * 0.4, 228);

        drawGlassPanel(ctx, 116, 278, 542, 68, 12, false);
        ctx.fillStyle = '#A7BEB3';
        ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('Trilha e narração alinhadas automaticamente', 136, 318);

        // Moving playhead
        const px = 128 + sceneT * 520;
        ctx.strokeStyle = '#E5B85C';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(px, 174);
        ctx.lineTo(px, 362);
        ctx.stroke();

        drawProgressBar(ctx, 116, 440, 542, 10, easeOutCubic(sceneT), '#34D399');
        ctx.fillStyle = '#A7BEB3';
        ctx.font = '500 14px "JetBrains Mono", monospace';
        ctx.fillText(`Renderização da peça · ${Math.round(sceneT * 100)}%`, 116, 480);

        // Right: Thumbnail card snapping together
        drawGlassPanel(ctx, 722, 108, 474, 434, 22, true);
        ctx.fillStyle = '#6EE7B7';
        ctx.font = '600 14px "JetBrains Mono", monospace';
        ctx.fillText('MINIATURA DO CANAL', 754, 148);

        const snap = easeOutCubic(clamp01(sceneT * 2.4));
        drawGlassPanel(ctx, 754, 176, 410, 240, 18, true);
        ctx.fillStyle = '#F2F7F4';
        ctx.font = '800 28px "Bricolage Grotesque", sans-serif';
        ctx.fillText('GUIA PRÁTICO', 782, 248 + (1 - snap) * -18);
        ctx.fillStyle = '#E5B85C';
        ctx.fillText('ANTES DE COMPRAR', 782, 286 + (1 - snap) * -18);

        drawRoundedRect(ctx, 782, 326, 170, 40, 10);
        ctx.fillStyle = '#34D399';
        ctx.fill();
        ctx.fillStyle = '#03120B';
        ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('CAPA PRONTA', 808, 351);

        drawCursor(ctx, 920, 465 - Math.sin(sceneT * Math.PI) * 70, sceneT > 0.7 ? (sceneT - 0.7) * 3 : 0);
      }

      // SCENE 4 (20–25s): Publicação e organização da rotina do canal
      else if (sceneIndex === 4) {
        drawTopSceneBadge(ctx, 'ETAPA 05', 'Publicação e rotina do canal', timeLabel);

        // Left: Flow routing into 3 channels
        const channels = ['Instagram', 'TikTok', 'YouTube'];
        channels.forEach((ch, idx) => {
          const cy = 118 + idx * 144;
          const fill = easeOutCubic(clamp01((sceneT - idx * 0.14) * 2.8));
          drawGlassPanel(ctx, 84, cy, 520, 122, 18, fill > 0.6);

          ctx.fillStyle = '#6EE7B7';
          ctx.font = '600 12px "JetBrains Mono", monospace';
          ctx.fillText(`CANAL 0${idx + 1} · FILA ORGANIZADA`, 112, cy + 34);

          ctx.fillStyle = '#F2F7F4';
          ctx.font = '700 24px "Bricolage Grotesque", sans-serif';
          ctx.fillText(ch, 112, cy + 70);

          drawProgressBar(ctx, 112, cy + 90, 460, 8, fill, '#34D399');
        });

        // Right: Weekly batch routine bars (purely organizational)
        drawGlassPanel(ctx, 636, 118, 560, 410, 22, true);
        ctx.fillStyle = '#6EE7B7';
        ctx.font = '600 14px "JetBrains Mono", monospace';
        ctx.fillText('ROTINA SEMANAL EM LOTES', 668, 160);

        const routineBlocks = [
          { label: 'Bloco 1 · Mineração de produtos', ratio: 0.9 },
          { label: 'Bloco 2 · Roteiros e voz no Muse', ratio: 0.85 },
          { label: 'Bloco 3 · Edição e agendamento', ratio: 0.95 },
        ];
        routineBlocks.forEach((rb, i) => {
          const ry = 196 + i * 102;
          const rFill = rb.ratio * easeOutCubic(clamp01((sceneT - i * 0.16) * 2.6));
          drawGlassPanel(ctx, 668, ry, 496, 82, 14, false);
          ctx.fillStyle = '#F2F7F4';
          ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
          ctx.fillText(rb.label, 690, ry + 34);
          drawProgressBar(ctx, 690, ry + 52, 450, 8, rFill, i === 2 ? '#E5B85C' : '#34D399');
        });
      }

      // SCENE 5 (25–30s): Os 14 módulos / 49 aulas e chamada final
      else {
        drawTopSceneBadge(ctx, 'ETAPA 06', 'Currículo completo e entrada', timeLabel);

        const enter = easeOutCubic(clamp01(sceneT * 3));

        // Left: Animated module stack fanning out cleanly
        drawGlassPanel(ctx, 84, 108, 610, 434, 22, false);
        ctx.fillStyle = '#6EE7B7';
        ctx.font = '600 14px "JetBrains Mono", monospace';
        ctx.fillText('TRILHA COMPLETA DO MÉTODO', 116, 148);

        const modDisplay = Math.round(14 * easeOutCubic(clamp01(sceneT * 2)));
        const lesDisplay = Math.round(49 * easeOutCubic(clamp01(sceneT * 2)));

        ctx.fillStyle = '#F2F7F4';
        ctx.font = '800 54px "Bricolage Grotesque", sans-serif';
        ctx.fillText(`${modDisplay} módulos`, 116, 224);

        ctx.fillStyle = '#6EE7B7';
        ctx.fillText(`${lesDisplay} aulas`, 414, 224);

        const highlights = [
          'Módulo 01 · Instalação e código DXNLXV (1M tokens conforme informado)',
          'Canais no Instagram, TikTok e YouTube passo a passo',
          'TikTok Shop, Shopee Afiliados e Mercado Livre Afiliados',
          'Automação assistida e organização com o Muse',
        ];
        highlights.forEach((hl, i) => {
          const ht = easeOutCubic(clamp01((sceneT - i * 0.1) * 3));
          const hy = 264 + i * 64 + (1 - ht) * 14;
          ctx.save();
          ctx.globalAlpha = ht;
          drawGlassPanel(ctx, 114, hy, 550, 50, 12, i === 0);
          ctx.fillStyle = '#F2F7F4';
          ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
          ctx.fillText(hl, 134, hy + 30);
          ctx.restore();
        });

        // Right: Final Offer Card
        drawGlassPanel(ctx, 722, 108 + (1 - enter) * 20, 474, 434, 24, true);
        ctx.fillStyle = '#A7BEB3';
        ctx.font = '500 15px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('Acesso ao método completo', 764, 174);

        ctx.fillStyle = '#F2F7F4';
        ctx.font = '800 30px "Bricolage Grotesque", sans-serif';
        ctx.fillText('Fábrica de Canais com IA', 764, 222);

        ctx.fillStyle = '#E5B85C';
        ctx.font = '800 62px "Bricolage Grotesque", sans-serif';
        ctx.fillText('R$ 19,97', 764, 326);

        ctx.fillStyle = '#A7BEB3';
        ctx.font = '400 14px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('Aprendizado organizado · Do zero à rotina semanal', 764, 372);

        const btnScale = 1 + 0.025 * Math.sin(elapsed * 5);
        ctx.save();
        ctx.translate(959, 456);
        ctx.scale(btnScale, btnScale);
        drawRoundedRect(ctx, -195, -30, 390, 60, 14);
        ctx.fillStyle = '#E5B85C';
        ctx.fill();
        ctx.fillStyle = '#080A08';
        ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Quero entrar no curso  →', 0, 7);
        ctx.restore();
      }
    },
    []
  );

  return (
    <VideoStagePlayer
      id="video-metodo"
      eyebrow="Visão geral do passo a passo"
      title="O método por etapas, em 30 segundos"
      subtitle="Acompanhe em seis passos visuais como você sai da escolha do nicho e chega à rotina de produção e publicação organizada dentro dos 14 módulos."
      stages={STAGES}
      drawFrame={drawFrame}
      showCtaButton={true}
      ctaText="Quero entrar no curso · R$ 19,97"
    />
  );
};
