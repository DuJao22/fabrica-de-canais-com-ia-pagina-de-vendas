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
  easeInOutCubic,
  easeOutCubic,
} from './videoCanvasHelpers';

const STAGES: VideoStage[] = [
  {
    timeRange: '0–5s',
    shortLabel: 'Canal sem rosto',
    caption: 'Crie canais e páginas organizadas sem precisar mostrar o rosto',
  },
  {
    timeRange: '5–10s',
    shortLabel: 'Ideias e roteiro IA',
    caption: 'IA e Muse geram pautas e escrevem o roteiro na sua frente',
  },
  {
    timeRange: '10–15s',
    shortLabel: 'Voz e legendas',
    caption: 'Narração guiada com ondas sonoras e legendas sincronizadas',
  },
  {
    timeRange: '15–20s',
    shortLabel: 'Cortes, zoom e edição',
    caption: 'Linha do tempo prática com cortes, zoom dinâmico e transições',
  },
  {
    timeRange: '20–25s',
    shortLabel: 'Miniatura e agenda',
    caption: 'Miniaturas montadas e calendário de publicações preenchido',
  },
  {
    timeRange: '25–30s',
    shortLabel: 'Painel + R$ 19,97',
    caption: 'Painel organizado de ponta a ponta — entre hoje por R$ 19,97',
  },
];

export const VideoBenefits30s: React.FC = () => {
  const drawFrame = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      w: number,
      h: number,
      elapsed: number,
      sceneIndex: number,
      sceneT: number
    ) => {
      drawBackdrop(ctx, w, h, elapsed, 0);

      const timeLabel = `${Math.min(30, Math.floor(elapsed))}s / 30s`;

      // SCENE 0 (0–5s): Canal sem rosto sendo criado na tela
      if (sceneIndex === 0) {
        drawTopSceneBadge(ctx, '01 / 06', 'Canal sem rosto em criação', timeLabel);

        const enter = easeOutCubic(clamp01(sceneT * 3.2));
        const panelY = 104 + (1 - enter) * 34;

        // Main channel builder browser card
        drawGlassPanel(ctx, 130, panelY, 1020, 440, 22, true);

        // Window header dots
        ctx.fillStyle = 'rgba(255,255,255,0.16)';
        ctx.beginPath();
        ctx.arc(166, panelY + 28, 5, 0, Math.PI * 2);
        ctx.arc(186, panelY + 28, 5, 0, Math.PI * 2);
        ctx.arc(206, panelY + 28, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#A7BEB3';
        ctx.font = '500 13px "JetBrains Mono", monospace';
        ctx.fillText('fabrica-de-canais / novo-perfil-tematico', 236, panelY + 33);

        // Geometric faceless avatar building
        const avatarScale = easeOutCubic(clamp01((sceneT - 0.12) * 3));
        ctx.save();
        ctx.translate(250, panelY + 145);
        ctx.scale(avatarScale, avatarScale);
        ctx.beginPath();
        ctx.arc(0, 0, 56, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(52, 211, 153, 0.14)';
        ctx.fill();
        ctx.lineWidth = 2.4;
        ctx.strokeStyle = '#34D399';
        ctx.stroke();

        // Abstract prism emblem inside avatar (no face!)
        ctx.beginPath();
        ctx.moveTo(0, -28);
        ctx.lineTo(24, 18);
        ctx.lineTo(-24, 18);
        ctx.closePath();
        ctx.strokeStyle = '#6EE7B7';
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.restore();

        // Typing channel name and bio
        const nameText = '@AchadosDeCasa.Oficial';
        const bioText = 'Curadoria diária de utilidades · Sem aparecer';
        const nameChars = Math.floor(nameText.length * clamp01((sceneT - 0.18) * 3.5));
        const bioChars = Math.floor(bioText.length * clamp01((sceneT - 0.36) * 2.8));

        ctx.fillStyle = '#F2F7F4';
        ctx.font = '700 28px "Bricolage Grotesque", sans-serif';
        ctx.fillText(nameText.slice(0, nameChars), 336, panelY + 126);

        ctx.fillStyle = '#A7BEB3';
        ctx.font = '400 17px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(bioText.slice(0, bioChars), 336, panelY + 162);

        // 3 platform slots activating sequentially
        const nets = ['Instagram', 'TikTok', 'YouTube'];
        nets.forEach((net, i) => {
          const itemT = easeOutCubic(clamp01((sceneT - (0.38 + i * 0.14)) * 3.5));
          const bx = 336 + i * 235;
          const by = panelY + 205;
          drawGlassPanel(ctx, bx, by, 215, 118, 16, itemT > 0.7);
          ctx.fillStyle = itemT > 0.7 ? '#6EE7B7' : '#728C7F';
          ctx.font = '600 13px "JetBrains Mono", monospace';
          ctx.fillText(itemT > 0.7 ? 'CONECTADO' : 'CONFIGURANDO', bx + 20, by + 34);

          ctx.fillStyle = '#F2F7F4';
          ctx.font = '700 22px "Bricolage Grotesque", sans-serif';
          ctx.fillText(net, bx + 20, by + 68);

          drawProgressBar(ctx, bx + 20, by + 88, 175, 7, itemT, '#34D399');
        });

        // Animated cursor clicking "+ Ativar Canal"
        const cursorX = 950 - easeInOutCubic(clamp01(sceneT * 1.4)) * 120;
        const cursorY = 470 - Math.sin(sceneT * Math.PI) * 90;
        const clickPulse = sceneT > 0.72 ? clamp01((sceneT - 0.72) * 4.5) : 0;
        drawCursor(ctx, cursorX, cursorY, clickPulse);
      }

      // SCENE 1 (5–10s): IA gerando ideias e roteiro com texto digitando
      else if (sceneIndex === 1) {
        drawTopSceneBadge(ctx, '02 / 06', 'IA gerando ideias e roteiro', timeLabel);

        // Left: Idea cards cascading in
        const ideas = [
          'Achadinho útil para cozinha',
          'Comparativo: modelo A vs B',
          '3 itens práticos para mesa',
          'Guia antes de escolher',
        ];
        drawGlassPanel(ctx, 78, 102, 410, 444, 20, false);
        ctx.fillStyle = '#6EE7B7';
        ctx.font = '600 14px "JetBrains Mono", monospace';
        ctx.fillText('IDEIAS MINERADAS', 108, 140);

        ideas.forEach((idea, i) => {
          const itemT = easeOutCubic(clamp01((sceneT - i * 0.12) * 3.4));
          const iy = 162 + i * 90 + (1 - itemT) * 20;
          ctx.save();
          ctx.globalAlpha = itemT;
          drawGlassPanel(ctx, 104, iy, 358, 72, 14, i === 0);
          ctx.fillStyle = '#F2F7F4';
          ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
          ctx.fillText(idea, 124, iy + 42);
          ctx.restore();
        });

        // Right: Muse script typing live
        drawGlassPanel(ctx, 514, 102, 688, 444, 20, true);
        ctx.fillStyle = '#6EE7B7';
        ctx.font = '600 14px "JetBrains Mono", monospace';
        ctx.fillText('MUSE · GERADOR DE ROTEIRO', 546, 140);

        const scriptLines = [
          { tag: 'GANCHO (0–3s)', text: 'Se você organiza sua bancada todo dia, olha esse detalhe.' },
          { tag: 'VISUAL (3–18s)', text: 'Corte rápido mostrando encaixe, tamanho real e uso na prática.' },
          { tag: 'CLAREZA (18–28s)', text: 'Compare as especificações antes de decidir qual modelo levar.' },
          { tag: 'CHAMADA (28–35s)', text: 'Link organizado na vitrine do perfil para conferir os detalhes.' },
        ];

        scriptLines.forEach((line, idx) => {
          const localT = clamp01((sceneT - idx * 0.18) * 3.2);
          const ly = 178 + idx * 88;

          drawGlassPanel(ctx, 542, ly, 632, 74, 12, false);
          ctx.fillStyle = '#E5B85C';
          ctx.font = '600 12px "JetBrains Mono", monospace';
          ctx.fillText(line.tag, 562, ly + 25);

          const visibleLen = Math.floor(line.text.length * localT);
          const typed = line.text.slice(0, visibleLen);
          ctx.fillStyle = '#F2F7F4';
          ctx.font = '500 15px "Plus Jakarta Sans", sans-serif';
          ctx.fillText(typed, 562, ly + 52);

          // Blinking caret on active line
          if (localT > 0.02 && localT < 0.99) {
            const wText = ctx.measureText(typed).width;
            if (Math.floor(elapsed * 8) % 2 === 0) {
              ctx.fillStyle = '#34D399';
              ctx.fillRect(564 + wText, ly + 37, 2.5, 19);
            }
          }
        });
      }

      // SCENE 2 (10–15s): Narração / ondas sonoras e legendas surgindo
      else if (sceneIndex === 2) {
        drawTopSceneBadge(ctx, '03 / 06', 'Narração, ondas e legendas', timeLabel);

        // Left: Audio waveform studio panel
        drawGlassPanel(ctx, 84, 108, 690, 428, 22, true);
        ctx.fillStyle = '#6EE7B7';
        ctx.font = '600 14px "JetBrains Mono", monospace';
        ctx.fillText('FAIXA DE NARRAÇÃO · VOZ NATURAL', 116, 148);

        // Continuous dynamic soundwave bars
        const barCount = 46;
        const baseWaveY = 305;
        for (let i = 0; i < barCount; i++) {
          const bx = 116 + i * 13.6;
          const phase = elapsed * 6.5 + i * 0.42;
          const amp = 24 + Math.abs(Math.sin(phase) * Math.cos(phase * 0.47)) * 105;
          const passed = i / barCount <= sceneT;
          ctx.fillStyle = passed ? '#34D399' : 'rgba(110, 231, 183, 0.22)';
          drawRoundedRect(ctx, bx, baseWaveY - amp / 2, 8, amp, 4);
          ctx.fill();
        }

        // Playhead sweeping across waveform
        const headX = 116 + sceneT * (barCount * 13.6 - 8);
        ctx.strokeStyle = '#E5B85C';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(headX, 185);
        ctx.lineTo(headX, 425);
        ctx.stroke();

        ctx.fillStyle = '#A7BEB3';
        ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('Ritmo limpo, sem ruído e sincronizado com o texto na tela', 116, 488);

        // Right: Vertical preview phone showing popping dynamic captions
        drawGlassPanel(ctx, 820, 102, 340, 446, 28, true);
        drawRoundedRect(ctx, 838, 124, 304, 402, 20);
        ctx.fillStyle = '#040B08';
        ctx.fill();

        const words = ['Mostre', 'o uso real', 'com clareza', 'e legendas', 'sincronizadas'];
        const activeWord = Math.floor(sceneT * words.length) % words.length;

        words.forEach((word, idx) => {
          const wy = 215 + idx * 46;
          const isCurrent = idx === activeWord;
          const popScale = isCurrent ? 1.06 : 1;
          ctx.save();
          ctx.translate(990, wy);
          ctx.scale(popScale, popScale);
          if (isCurrent) {
            drawRoundedRect(ctx, -110, -20, 220, 36, 10);
            ctx.fillStyle = 'rgba(52, 211, 153, 0.22)';
            ctx.fill();
          }
          ctx.textAlign = 'center';
          ctx.fillStyle = isCurrent ? '#6EE7B7' : idx < activeWord ? '#F2F7F4' : '#728C7F';
          ctx.font = isCurrent
            ? '800 22px "Bricolage Grotesque", sans-serif'
            : '600 18px "Plus Jakarta Sans", sans-serif';
          ctx.fillText(word, 0, 5);
          ctx.restore();
        });
      }

      // SCENE 3 (15–20s): Linha do tempo de edição com cortes, zoom e transições
      else if (sceneIndex === 3) {
        drawTopSceneBadge(ctx, '04 / 06', 'Linha do tempo, cortes e zoom', timeLabel);

        // Top preview monitor showing animated zoom + diagonal wipe transition
        drawGlassPanel(ctx, 280, 96, 720, 232, 20, true);
        ctx.save();
        drawRoundedRect(ctx, 298, 112, 684, 200, 14);
        ctx.clip();

        const zoomScale = 1 + 0.16 * Math.sin(sceneT * Math.PI * 2);
        ctx.translate(640, 212);
        ctx.scale(zoomScale, zoomScale);
        ctx.fillStyle = '#07150F';
        ctx.fillRect(-342, -100, 684, 200);

        // Geometric product showcase graphic zooming smoothly
        drawGlassPanel(ctx, -140, -64, 280, 128, 16, true);
        ctx.fillStyle = '#6EE7B7';
        ctx.font = '600 13px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`ZOOM ${(zoomScale * 100).toFixed(0)}% · ENQUADRAMENTO`, 0, -14);
        ctx.fillStyle = '#F2F7F4';
        ctx.font = '700 22px "Bricolage Grotesque", sans-serif';
        ctx.fillText('Cena com foco dinâmico', 0, 24);

        // Sweeping glass transition beam
        const wipeX = -460 + sceneT * 920;
        const beamGrad = ctx.createLinearGradient(wipeX - 70, -100, wipeX + 70, 100);
        beamGrad.addColorStop(0, 'rgba(110,231,183,0)');
        beamGrad.addColorStop(0.5, 'rgba(110,231,183,0.35)');
        beamGrad.addColorStop(1, 'rgba(110,231,183,0)');
        ctx.fillStyle = beamGrad;
        ctx.fillRect(wipeX - 70, -120, 140, 240);
        ctx.restore();

        // Bottom Multi-Track Timeline
        drawGlassPanel(ctx, 84, 348, 1112, 204, 20, false);
        ctx.fillStyle = '#A7BEB3';
        ctx.font = '600 13px "JetBrains Mono", monospace';
        ctx.fillText('TIMELINE DE EDIÇÃO · CORTES & TRANSIÇÕES', 114, 380);

        // Video Track blocks
        const clips = [
          { x: 114, w: 220, label: 'Clipe 01 · Gancho' },
          { x: 344, w: 260, label: 'Clipe 02 · Zoom produto' },
          { x: 614, w: 240, label: 'Clipe 03 · Detalhe' },
          { x: 864, w: 296, label: 'Clipe 04 · Fechamento' },
        ];
        clips.forEach((clip, idx) => {
          const slide = easeOutCubic(clamp01((sceneT - idx * 0.08) * 3));
          const cx = clip.x + (1 - slide) * 40;
          drawGlassPanel(ctx, cx, 400, clip.w, 54, 10, idx % 2 === 1);
          ctx.fillStyle = '#F2F7F4';
          ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
          ctx.fillText(clip.label, cx + 14, 432);
        });

        // Audio / Transition track
        drawGlassPanel(ctx, 114, 468, 1046, 44, 10, false);
        for (let d = 0; d < 4; d++) {
          const kx = 240 + d * 240;
          ctx.save();
          ctx.translate(kx, 490);
          ctx.rotate(Math.PI / 4);
          ctx.fillStyle = '#E5B85C';
          ctx.fillRect(-7, -7, 14, 14);
          ctx.restore();
        }

        // Animated cutting playhead
        const cutX = 120 + sceneT * 1020;
        ctx.strokeStyle = '#34D399';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cutX, 390);
        ctx.lineTo(cutX, 526);
        ctx.stroke();
      }

      // SCENE 4 (20–25s): Miniatura chamativa sendo montada + calendário preenchendo
      else if (sceneIndex === 4) {
        drawTopSceneBadge(ctx, '05 / 06', 'Miniatura e calendário semanal', timeLabel);

        // Left: Thumbnail builder assembling layers
        drawGlassPanel(ctx, 84, 104, 510, 440, 22, true);
        ctx.fillStyle = '#6EE7B7';
        ctx.font = '600 14px "JetBrains Mono", monospace';
        ctx.fillText('COMPOSITOR DE MINIATURA', 116, 142);

        const layer1 = easeOutCubic(clamp01(sceneT * 3.5));
        const layer2 = easeOutCubic(clamp01((sceneT - 0.22) * 3.5));
        const layer3 = easeOutCubic(clamp01((sceneT - 0.45) * 3.5));

        // Thumbnail canvas preview
        drawGlassPanel(ctx, 116, 168, 446, 260, 18, true);

        // Layer 1: High-contrast headline flying in
        ctx.save();
        ctx.globalAlpha = layer1;
        ctx.fillStyle = '#F2F7F4';
        ctx.font = '800 30px "Bricolage Grotesque", sans-serif';
        ctx.fillText('3 DETALHES', 146 + (1 - layer1) * -30, 240);
        ctx.fillStyle = '#E5B85C';
        ctx.fillText('ANTES DE ESCOLHER', 146 + (1 - layer1) * -30, 280);
        ctx.restore();

        // Layer 2: Product focal box flying in from right
        ctx.save();
        ctx.globalAlpha = layer2;
        drawGlassPanel(ctx, 378 + (1 - layer2) * 40, 300, 160, 106, 14, true);
        ctx.fillStyle = '#6EE7B7';
        ctx.font = '600 12px "JetBrains Mono", monospace';
        ctx.fillText('FOCO VISUAL', 398, 344);
        ctx.fillStyle = '#F2F7F4';
        ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('Item em destaque', 398, 374);
        ctx.restore();

        // Layer 3: Contrast outline badge
        if (layer3 > 0.1) {
          ctx.save();
          ctx.globalAlpha = layer3;
          drawRoundedRect(ctx, 146, 336, 175, 42, 10);
          ctx.fillStyle = '#34D399';
          ctx.fill();
          ctx.fillStyle = '#03120B';
          ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
          ctx.fillText('CAPA EXPORTADA', 166, 362);
          ctx.restore();
        }

        ctx.fillStyle = '#A7BEB3';
        ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('Camadas organizadas com leitura imediata no feed', 116, 488);

        // Right: Weekly Calendar filling slot by slot
        drawGlassPanel(ctx, 622, 104, 574, 440, 22, false);
        ctx.fillStyle = '#6EE7B7';
        ctx.font = '600 14px "JetBrains Mono", monospace';
        ctx.fillText('CALENDÁRIO DE PUBLICAÇÕES', 654, 142);

        const days = ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
        days.forEach((day, idx) => {
          const col = idx % 3;
          const row = Math.floor(idx / 3);
          const dx = 654 + col * 176;
          const dy = 172 + row * 170;
          const filled = sceneT >= 0.12 + idx * 0.13;

          drawGlassPanel(ctx, dx, dy, 160, 148, 16, filled);
          ctx.fillStyle = filled ? '#6EE7B7' : '#728C7F';
          ctx.font = '700 13px "JetBrains Mono", monospace';
          ctx.fillText(day, dx + 18, dy + 32);

          if (filled) {
            ctx.fillStyle = '#F2F7F4';
            ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
            ctx.fillText('Agendado', dx + 18, dy + 72);
            ctx.fillStyle = '#A7BEB3';
            ctx.font = '400 12px "Plus Jakarta Sans", sans-serif';
            ctx.fillText('Reels · TikTok · Shorts', dx + 18, dy + 98);
            drawProgressBar(ctx, dx + 18, dy + 118, 124, 6, 1, '#34D399');
          } else {
            ctx.fillStyle = '#728C7F';
            ctx.font = '400 13px "Plus Jakarta Sans", sans-serif';
            ctx.fillText('Aguardando fila', dx + 18, dy + 78);
          }
        });

        const curIdx = Math.min(5, Math.floor(sceneT * 6));
        const cCol = curIdx % 3;
        const cRow = Math.floor(curIdx / 3);
        drawCursor(ctx, 734 + cCol * 176, 255 + cRow * 170, (sceneT * 6) % 1);
      }

      // SCENE 5 (25–30s): Painel do canal organizado + chamada R$ 19,97
      else {
        drawTopSceneBadge(ctx, '06 / 06', 'Operação organizada + oferta', timeLabel);

        const enter = easeOutCubic(clamp01(sceneT * 3));

        // Left: Organized channel workflow bars (organizational only, no fake views/income)
        drawGlassPanel(ctx, 84, 104, 620, 440, 22, false);
        ctx.fillStyle = '#6EE7B7';
        ctx.font = '600 14px "JetBrains Mono", monospace';
        ctx.fillText('PAINEL DA FÁBRICA · STATUS DO FLUXO', 116, 142);

        const workflows = [
          { name: 'Instagram · Páginas temáticas', ratio: 0.92, stage: 'Roteiros e fila em dia' },
          { name: 'TikTok · Canais de achadinhos', ratio: 0.86, stage: 'Produção em lote ativa' },
          { name: 'YouTube · Shorts e comparativos', ratio: 0.8, stage: 'Calendário organizado' },
          { name: 'Muse · Central de automação assistida', ratio: 0.95, stage: 'Fluxo padronizado' },
        ];

        workflows.forEach((wf, i) => {
          const fy = 176 + i * 86;
          const barFill = wf.ratio * easeOutCubic(clamp01((sceneT - i * 0.09) * 2.5));
          drawGlassPanel(ctx, 114, fy, 560, 72, 14, i === 3);
          ctx.fillStyle = '#F2F7F4';
          ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
          ctx.fillText(wf.name, 134, fy + 30);

          ctx.fillStyle = '#A7BEB3';
          ctx.font = '400 12px "Plus Jakarta Sans", sans-serif';
          ctx.fillText(wf.stage, 134, fy + 52);

          drawProgressBar(ctx, 430, fy + 32, 220, 8, barFill, i === 3 ? '#E5B85C' : '#34D399');
        });

        // Right: Price & CTA Callout Card
        drawGlassPanel(ctx, 732, 104 + (1 - enter) * 20, 464, 440, 24, true);

        ctx.fillStyle = '#6EE7B7';
        ctx.font = '600 14px "JetBrains Mono", monospace';
        ctx.fillText('FÁBRICA DE CANAIS COM IA', 772, 160);

        ctx.fillStyle = '#F2F7F4';
        ctx.font = '800 32px "Bricolage Grotesque", sans-serif';
        ctx.fillText('14 módulos completos', 772, 214);
        ctx.fillText('49 aulas passo a passo', 772, 254);

        ctx.fillStyle = '#A7BEB3';
        ctx.font = '400 16px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('Inclui módulo inicial com o código DXNLXV', 772, 300);

        ctx.fillStyle = '#E5B85C';
        ctx.font = '800 58px "Bricolage Grotesque", sans-serif';
        ctx.fillText('R$ 19,97', 772, 386);

        // Animated gold CTA button inside canvas
        const btnPulse = 1 + 0.025 * Math.sin(elapsed * 5);
        ctx.save();
        ctx.translate(964, 468);
        ctx.scale(btnPulse, btnPulse);
        drawRoundedRect(ctx, -190, -30, 380, 60, 14);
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
      id="video-beneficios"
      eyebrow="Demonstração visual em 30 segundos"
      title="Em 30 segundos: os mega benefícios do Fábrica de Canais com IA"
      subtitle="Veja em movimento como funciona o fluxo de criação de canais sem precisar aparecer, do roteiro no Muse até a organização da sua fila de publicações."
      stages={STAGES}
      drawFrame={drawFrame}
      showCtaButton={true}
      ctaText="Quero entrar no curso · R$ 19,97"
    />
  );
};
