import { jsPDF } from 'jspdf';
import {
  AD_CREATIVES,
  CAMPAIGN_META,
  CLASS_FORMATS,
  computeBudgetSimulation,
  FINAL_INSIGHT,
  MATCH_STATS,
  SALES_PITCH,
} from '../data/index.js';

function cleanText(text) {
  return String(text ?? '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function exportCampaignPdf(campaignData = {}) {
  const meta = campaignData?.meta || CAMPAIGN_META;
  const classFormats = campaignData?.classFormats || CLASS_FORMATS;
  const creatives =
    Array.isArray(campaignData?.creatives) && campaignData.creatives.length > 0
      ? campaignData.creatives
      : AD_CREATIVES;
  const simulation = campaignData?.simulation || computeBudgetSimulation();
  const stats = campaignData?.stats || MATCH_STATS;
  const insight = campaignData?.insight || FINAL_INSIGHT;
  const pitch = campaignData?.pitch || SALES_PITCH;

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 16;
  const contentWidth = pageWidth - marginX * 2;
  let cursorY = 18;

  const ensureSpace = (neededMm = 18) => {
    if (cursorY + neededMm > pageHeight - 18) {
      doc.addPage();
      cursorY = 18;
    }
  };

  const addSectionTitle = (title) => {
    ensureSpace(16);
    doc.setFillColor(15, 52, 102);
    doc.rect(marginX, cursorY, contentWidth, 8, 'F');
    doc.setFillColor(212, 164, 55);
    doc.rect(marginX, cursorY, 3, 8, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(255, 255, 255);
    doc.text(cleanText(title).toUpperCase(), marginX + 6, cursorY + 5.5);
    cursorY += 12;
    doc.setTextColor(22, 28, 38);
  };

  const addParagraph = (text, { bold = false, fontSize = 9.5, color = [30, 36, 48], gap = 3 } = {}) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(cleanText(text), contentWidth);
    const lineHeight = fontSize * 0.45;
    ensureSpace(lines.length * lineHeight + gap + 2);
    doc.text(lines, marginX, cursorY);
    cursorY += lines.length * lineHeight + gap;
  };

  // Header Banner
  doc.setFillColor(8, 14, 26);
  doc.rect(0, 0, pageWidth, 38, 'F');
  doc.setFillColor(212, 164, 55);
  doc.rect(0, 36, pageWidth, 2, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(244, 246, 250);
  doc.text(cleanText(`${meta.brand} · ${meta.title}`), marginX, 14);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(242, 201, 92);
  doc.text(cleanText(meta.valueProposition), marginX, 21);

  doc.setFontSize(8.2);
  doc.setTextColor(180, 194, 214);
  doc.text(
    cleanText(`${meta.responsibleGaming?.badge || '+18 · Juego Responsable'} | Todas las cifras y KPIs son hipoteticos`),
    marginX,
    29
  );

  cursorY = 46;

  // 1. Insight & Responsible Gaming
  addSectionTitle('1. Insight del caso Gabriela y Juego Responsable (+18)');
  addParagraph(insight.headline, { bold: true, fontSize: 10.5, color: [15, 52, 102] });
  addParagraph(insight.subline, { fontSize: 9 });
  addParagraph(`Aviso obligatorio: ${meta.responsibleGaming?.notice || ''}`, {
    fontSize: 8.5,
    color: [80, 62, 18],
  });
  addParagraph(`Nota de cifras: ${meta.hypotheticalDisclaimer || ''}`, {
    fontSize: 8.5,
    color: [90, 96, 110],
  });

  // 2. Buyer Persona (10 boxes)
  addSectionTitle('2. Buyer Persona · Formato de clase (10 casillas)');
  const boxes = classFormats?.buyerPersona?.boxes || [];
  boxes.forEach((box) => {
    addParagraph(`${box.number}. ${box.label} (${box.block}): ${box.value}`, {
      fontSize: 8.6,
      gap: 2,
    });
  });

  // 3. Funnel TOFU / MOFU / BOFU
  addSectionTitle('3. Embudo TOFU / MOFU / BOFU (Estrategia · Medios · Acciones · KPIs hipoteticos)');
  const funnelStages = classFormats?.funnel?.stages || [];
  funnelStages.forEach((stage) => {
    addParagraph(`${stage.code} · ${stage.name} [${stage.matchPeriod}]`, {
      bold: true,
      fontSize: 9.5,
      color: [15, 52, 102],
      gap: 1.5,
    });
    addParagraph(`Objetivo: ${stage.objective}`, { fontSize: 8.5, gap: 1.5 });
    addParagraph(`Estrategias: ${(stage.strategies || []).join(' · ')}`, { fontSize: 8.5, gap: 1.5 });
    addParagraph(`Medios: ${(stage.media || []).join(' · ')}`, { fontSize: 8.5, gap: 1.5 });
    addParagraph(`Acciones: ${(stage.actions || []).join(' ')}`, { fontSize: 8.5, gap: 1.5 });
    addParagraph(`KPIs (hipoteticos): ${(stage.kpis || []).join(' | ')}`, {
      fontSize: 8.4,
      color: [20, 95, 62],
      gap: 3.5,
    });
  });

  // 4. 6 Ad Creatives
  addSectionTitle('4. Galeria de 6 anuncios reales (KPIs hipoteticos)');
  creatives.forEach((ad, idx) => {
    addParagraph(
      `${idx + 1}. ${ad.format} (${ad.dimensions}) — ${ad.stage} | ${ad.strategy}`,
      { bold: true, fontSize: 9, color: [15, 52, 102], gap: 1.2 }
    );
    addParagraph(`Titular: "${ad.headline}" | CTA: ${ad.cta}`, { fontSize: 8.5, gap: 1.2 });
    addParagraph(
      `KPI hipotetico: ${ad.kpi?.value || ''} (Supuesto: ${ad.kpi?.assumption || ''})`,
      { fontSize: 8.2, color: [75, 84, 98], gap: 3 }
    );
  });

  // 5. Budget Simulator Snapshot
  addSectionTitle('5. Simulador de presupuesto · Mesa del tecnico (Hipotetico)');
  addParagraph(
    `Presupuesto total: $${simulation.inputs.totalBudget.toLocaleString('es-MX')} MXN | Reparto: ${simulation.inputs.pctProspecting}% Prospecting · ${simulation.inputs.pctSem}% SEM · ${simulation.inputs.pctRetargeting}% Retargeting`,
    { bold: true, fontSize: 9, gap: 2 }
  );
  addParagraph(
    `Resultados proyectados (hipoteticos): Alcance ${simulation.alcance.toLocaleString('es-MX')} | Leads ${simulation.leads.toLocaleString('es-MX')} | Conversiones ($) ${simulation.conversiones.toLocaleString('es-MX')} | Renovaciones ($) ${simulation.renovaciones.toLocaleString('es-MX')} | CPL $${simulation.cpl} MXN | CAC $${simulation.cac} MXN | ROAS ${simulation.roas}x`,
    { fontSize: 8.6, color: [20, 95, 62], gap: 2.5 }
  );
  (simulation.assumptions || []).forEach((item) => {
    addParagraph(`- ${item}`, { fontSize: 8.1, color: [75, 84, 98], gap: 1.5 });
  });

  // 6. Match Stats & Sales Pitch
  addSectionTitle('6. Estadisticas del partido y discurso de venta (Hipotetico)');
  if (stats?.possession) {
    addParagraph(
      `Posesion estrategica (hipotetico): ${stats.possession.brandingPct}% Branding vs ${stats.possession.performancePct}% Performance. ${stats.possession.note}`,
      { fontSize: 8.6, gap: 2.5 }
    );
  }
  addParagraph(pitch.hook, { bold: true, fontSize: 9.5, color: [15, 52, 102], gap: 2 });
  (pitch.paragraphs || []).forEach((p) => {
    addParagraph(p, { fontSize: 8.7, gap: 2 });
  });
  addParagraph(pitch.closingCta, { bold: true, fontSize: 9, color: [20, 95, 62], gap: 2 });

  // Page numbers footer
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i += 1) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(120, 128, 142);
    doc.text(
      `SportsTech Campaign Experience · Caso Gabriela · +18 Juego responsable · Cifras hipoteticas · Pag. ${i}/${totalPages}`,
      marginX,
      pageHeight - 8
    );
  }

  const filename = 'sportstech-campana-gabriela.pdf';
  doc.save(filename);
  return filename;
}
