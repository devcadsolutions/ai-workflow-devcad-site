import * as THREE from 'three';
import type { WorkflowId } from '../cms/types';
import type { ShowcaseItem } from '../content/showcaseItems';

import printImg from '../assets/images/print_display_studio_1796278677972.webp';
import dentalImg from '../assets/images/dental_clinic_suite_1796278678477.webp';
import retailImg from '../assets/images/retail_fulfillment_atelier_1796278678164.webp';
import knowledgeImg from '../assets/images/knowledge_archive_studio_1796278678444.webp';
import accountingImg from '../assets/images/accounting_ledger_desk_1796278679310.webp';
import aecImg from '../assets/images/aec_engineering_studio_1796278678004.webp';

const IMAGE_BY_WORKFLOW: Partial<Record<WorkflowId, string>> = {
  'sales-inquiry': printImg,
  'dental-clinic': dentalImg,
  'support-request': retailImg,
  'internal-knowledge': knowledgeImg,
  'invoice-matching': accountingImg,
  'project-coordination': aecImg,
};

const FALLBACK_PALETTE: Record<string, [string, string, string]> = {
  'sales-inquiry': ['#2c2218', '#14110f', '#c99762'],
  'dental-clinic': ['#1e2726', '#101414', '#86b5ad'],
  'support-request': ['#202124', '#0f1012', '#d2a26e'],
  'internal-knowledge': ['#231f1b', '#12100e', '#b99b72'],
  'invoice-matching': ['#191c22', '#0b0d10', '#d0a96b'],
  'project-coordination': ['#1c1e21', '#0c0d0f', '#a9b3c2'],
};

function drawBackdropPattern(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  useCase: ShowcaseItem,
) {
  const [c1, c2, accent] =
    FALLBACK_PALETTE[useCase.id] || ['#1f1f22', '#0d0d0f', '#c99762'];

  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, c1);
  grad.addColorStop(1, c2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 1;
  for (let x = 80; x < w; x += 120) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 80; y < h; y += 120) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  ctx.strokeStyle = accent;
  ctx.globalAlpha = 0.24;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(w * 0.65, h * 0.44, 210, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawCardOverlay(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  useCase: ShowcaseItem,
  index: number,
) {
  // Top vignette strip
  const topGrad = ctx.createLinearGradient(0, 0, 0, h * 0.24);
  topGrad.addColorStop(0, 'rgba(0, 0, 0, 0.56)');
  topGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = topGrad;
  ctx.fillRect(0, 0, w, h * 0.24);

  // Bottom editorial legibility vignette
  const botGrad = ctx.createLinearGradient(0, h * 0.48, 0, h);
  botGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
  botGrad.addColorStop(0.65, 'rgba(0, 0, 0, 0.52)');
  botGrad.addColorStop(1, 'rgba(0, 0, 0, 0.84)');
  ctx.fillStyle = botGrad;
  ctx.fillRect(0, h * 0.48, w, h * 0.52);

  // Top-left workflow index + category
  const num = String(index + 1).padStart(2, '0');
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
  ctx.font = '500 17px "IBM Plex Mono", ui-monospace, monospace';
  ctx.textBaseline = 'top';
  ctx.fillText(
    useCase.caseStudy
      ? `CASE ${num} · ${useCase.caseStudy.category.toUpperCase()}`
      : `${num}  /  ${useCase.category.toUpperCase()}`,
    44,
    34,
    w * 0.62,
  );

  // Top-right subtle review gate caption
  ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.font = '500 15px "IBM Plex Mono", ui-monospace, monospace';
  ctx.textAlign = 'right';
  ctx.fillText(
    useCase.caseStudy ? 'ILLUSTRATIVE IMAGE' : `GATE: ${useCase.whatTeamControls.toUpperCase()}`,
    w - 44,
    34,
    w * 0.3,
  );
  ctx.restore();

  // Subtle architectural display word centered softly (reminiscent of Solare watermark)
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.font = '600 104px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (useCase.caseStudy) ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
  const centerWord = useCase.caseStudy
    ? useCase.caseStudy.before
      ? `${useCase.caseStudy.before} → ${useCase.caseStudy.after}`
      : useCase.caseStudy.after
    :
    useCase.id === 'dental-clinic'
      ? 'Dental Suite'
      : useCase.id === 'sales-inquiry'
        ? 'Quote Spec'
        : useCase.id === 'support-request'
          ? 'Order Desk'
          : useCase.id === 'internal-knowledge'
            ? 'SOP Index'
            : useCase.id === 'invoice-matching'
              ? 'PO Match'
              : 'CAD Sync';
  ctx.font = useCase.caseStudy?.before
    ? '600 70px "Plus Jakarta Sans", sans-serif'
    : '600 104px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(centerWord, w * 0.5, h * 0.48, w * 0.82);
  if (useCase.caseStudy) {
    const grade = useCase.caseStudy.evidence.match(/·\s*([A-Z](?:\/[A-Z])?)$/)?.[1] || '—';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.font = '500 18px "IBM Plex Mono", ui-monospace, monospace';
    ctx.fillText(`${useCase.caseStudy.unit.toUpperCase()} · EVIDENCE ${grade}`, w * 0.5, h * 0.59, w * 0.78);
  }
  ctx.restore();

  // Bottom-left title + business subtitle (Jesper Landberg lower-left card caption)
  ctx.save();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'bottom';

  ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
  ctx.font = useCase.caseStudy
    ? '600 38px "Plus Jakarta Sans", -apple-system, sans-serif'
    : '600 42px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText(useCase.caseStudy ? useCase.caseStudy.headline : useCase.sampleBusiness, 44, h - 68, w - 140);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.font = '400 22px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText(
    useCase.caseStudy
      ? useCase.caseStudy.evidence
      : `${useCase.title}  —  ${useCase.whatGoesIn} → ${useCase.whatAiHelpsWith}`,
    44,
    h - 34,
    w - 140,
  );
  ctx.restore();

  // Bottom-right circular black arrow button (matches ref-jesper-hero2.png)
  const cx = w - 58;
  const cy = h - 56;
  const radius = 24;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(12, 12, 14, 0.88)';
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
  ctx.stroke();

  // Crisp arrow icon
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 7, cy);
  ctx.lineTo(cx + 7, cy);
  ctx.moveTo(cx + 2, cy - 5);
  ctx.lineTo(cx + 7, cy);
  ctx.lineTo(cx + 2, cy + 5);
  ctx.stroke();
  ctx.restore();
}

export function createShowcaseCardTexture(
  useCase: ShowcaseItem,
  index: number,
  maxAnisotropy: number,
  onImageReady?: () => void,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 768;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    drawBackdropPattern(ctx, canvas.width, canvas.height, useCase);
    drawCardOverlay(ctx, canvas.width, canvas.height, useCase, index);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.max(1, maxAnisotropy);
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;

  const imgSrc = useCase.caseStudy
    ? useCase.caseStudy.image.replace('w=1800', 'w=960')
    : IMAGE_BY_WORKFLOW[useCase.id];
  if (imgSrc && ctx) {
    const img = new Image();
    img.decoding = 'async';
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      // Cover-crop onto 1280x768 canvas
      const imgAspect = img.naturalWidth / Math.max(1, img.naturalHeight);
      const canvasAspect = canvas.width / canvas.height;
      let sx = 0;
      let sy = 0;
      let sw = img.naturalWidth;
      let sh = img.naturalHeight;
      if (imgAspect > canvasAspect) {
        sw = img.naturalHeight * canvasAspect;
        sx = (img.naturalWidth - sw) * 0.5;
      } else {
        sh = img.naturalWidth / canvasAspect;
        sy = (img.naturalHeight - sh) * 0.5;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
      drawCardOverlay(ctx, canvas.width, canvas.height, useCase, index);
      texture.needsUpdate = true;
      onImageReady?.();
    };
    img.src = imgSrc;
  }

  return texture;
}
