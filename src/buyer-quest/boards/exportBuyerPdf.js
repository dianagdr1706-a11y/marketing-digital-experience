import { jsPDF } from 'jspdf';
import { BUYER_FIELDS, JOURNEY_ROWS, JOURNEY_STAGES, gradeSubmission } from '../data/index.js';

function stringifyValue(val) {
  if (!val) return 'Sin completar';
  if (typeof val === 'string') return val.trim() || 'Sin completar';
  if (Array.isArray(val)) {
    const joined = val
      .map((item) => (typeof item === 'string' ? item : item?.name || item?.text || item?.label || ''))
      .filter(Boolean)
      .join(', ');
    return joined || 'Sin completar';
  }
  if (typeof val === 'object') {
    return val.name || val.text || val.label || 'Sin completar';
  }
  return String(val);
}

function isSportsTechCharacter(character) {
  if (!character) return false;
  return Boolean(
    character.responsibleGamingNotice ||
      /sportstech/i.test(String(character.product || '')) ||
      character.id === 'gabriela' ||
      character.id === 'axel'
  );
}

function slugify(str) {
  return String(str || 'expediente')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/**
 * Genera y descarga offline el PDF completo de Buyer Quest:
 * 1. Buyer Persona (10 casillas + Insight)
 * 2. Customer Journey (5 etapas x 6 filas)
 * 3. Embudo TOFU / MOFU / BOFU (Estrategia, Medios, Acciones, KPI)
 * 4. Hoja corregida con Pluma Roja + "Lo que aprendiste"
 */
export function exportBuyerPdf(payload = {}) {
  const {
    character = {},
    mode = 'Práctica',
    interviewLog = [],
    buyerBoard = {},
    insight = '',
    journeyBoard = {},
    funnelBoard = {},
    grade: providedGrade,
  } = payload;

  const grade =
    providedGrade ||
    gradeSubmission({
      character,
      interviewLog,
      buyerBoard,
      insight,
      journeyBoard,
      funnelBoard,
    });

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  const INK = [29, 26, 22];
  const MUTED = [92, 84, 73];
  const RED = [184, 36, 42];
  const PAPER = [247, 243, 235];
  const RULE = [216, 206, 189];
  const GOLD_BG = [247, 238, 214];
  const RED_BG = [246, 225, 226];

  const drawPageChrome = (sectionLabel) => {
    doc.setFillColor(...PAPER);
    doc.rect(0, 0, pageWidth, 14, 'F');
    doc.setDrawColor(...RULE);
    doc.line(margin, 14, pageWidth - margin, 14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...MUTED);
    doc.text('BUYER QUEST · LIBRETA DE ESTRATEGIA', margin, 9);
    doc.text(sectionLabel, pageWidth - margin, 9, { align: 'right' });
    y = 22;
  };

  const ensureSpace = (neededMm, sectionLabel) => {
    if (y + neededMm > pageHeight - 16) {
      doc.addPage();
      drawPageChrome(sectionLabel);
    }
  };

  const writeSectionHeading = (title, subtitle) => {
    doc.setFont('times', 'bold');
    doc.setFontSize(17);
    doc.setTextColor(...INK);
    doc.text(title, margin, y);
    y += 6;
    if (subtitle) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(...MUTED);
      const lines = doc.splitTextToSize(subtitle, contentWidth);
      doc.text(lines, margin, y);
      y += lines.length * 4.5 + 3;
    } else {
      y += 2;
    }
    doc.setDrawColor(...RULE);
    doc.line(margin, y, pageWidth - margin, y);
    y += 6;
  };

  // =========================================================================
  // PAGE 1: BUYER PERSONA + INSIGHT
  // =========================================================================
  drawPageChrome('1 / 4 · Buyer Persona');
  writeSectionHeading(
    `Expediente Buyer Quest: ${character.name || 'Caso de clase'}`,
    `Producto: ${character.product || 'No especificado'} · Modo: ${mode} · Calificación final: ${grade.totalScore}/100 (${grade.letterStamp})`
  );

  if (isSportsTechCharacter(character)) {
    doc.setFillColor(...GOLD_BG);
    doc.rect(margin, y, contentWidth, 11, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...INK);
    const rgText =
      character.responsibleGamingNotice ||
      'Aviso SportsTech: Plataforma exclusiva +18 · Juego responsable con Modo Aprende y límite de gasto mensual.';
    const rgLines = doc.splitTextToSize(rgText, contentWidth - 6);
    doc.text(rgLines, margin + 3, y + 4.5);
    y += 15;
  }

  for (const field of BUYER_FIELDS) {
    const val = stringifyValue(buyerBoard[field.id]);
    const valLines = doc.splitTextToSize(val, contentWidth - 6);
    const boxH = Math.max(12, valLines.length * 4.4 + 8);
    ensureSpace(boxH + 3, '1 / 4 · Buyer Persona');

    doc.setDrawColor(...RULE);
    doc.setFillColor(252, 250, 245);
    doc.rect(margin, y, contentWidth, boxH, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...MUTED);
    doc.text(`${field.label.toUpperCase()} (${field.block})`, margin + 3, y + 4.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(...INK);
    doc.text(valLines, margin + 3, y + 9.2);
    y += boxH + 2.5;
  }

  const insightLines = doc.splitTextToSize(stringifyValue(insight), contentWidth - 8);
  const insightBoxH = Math.max(18, insightLines.length * 5 + 11);
  ensureSpace(insightBoxH + 4, '1 / 4 · Buyer Persona');
  doc.setFillColor(243, 231, 198);
  doc.setDrawColor(...INK);
  doc.rect(margin, y, contentWidth, insightBoxH, 'FD');
  doc.setFont('times', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...INK);
  doc.text('INSIGHT DEL BUYER PERSONA', margin + 4, y + 6);
  doc.setFont('times', 'italic');
  doc.setFontSize(10.5);
  doc.text(insightLines, margin + 4, y + 12);

  // =========================================================================
  // PAGE 2: CUSTOMER JOURNEY (5 ETAPAS x 6 FILAS)
  // =========================================================================
  doc.addPage();
  drawPageChrome('2 / 4 · Customer Journey');
  writeSectionHeading(
    'Customer Journey (5 etapas × 6 filas)',
    'Recorrido completo desde Reconocimiento en frío hasta Fidelización ($) con estrategias digitales de clase.'
  );

  const stageFills = {
    reconocimiento: [216, 228, 215],
    consideracion: [242, 221, 208],
    decision: [226, 223, 215],
    retencion: [213, 227, 235],
    fidelizacion: [243, 231, 198],
  };

  for (const stage of JOURNEY_STAGES) {
    ensureSpace(46, '2 / 4 · Customer Journey');
    const fill = stageFills[stage.id] || PAPER;
    doc.setFillColor(...fill);
    doc.rect(margin, y, contentWidth, 8, 'F');
    doc.setFont('times', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...INK);
    doc.text(`${stage.label} — ${stage.subtitle}`, margin + 3, y + 5.5);
    y += 10;

    const stageData = journeyBoard[stage.id] || {};
    for (const row of JOURNEY_ROWS) {
      const val = stringifyValue(stageData[row.id]);
      const lines = doc.splitTextToSize(`${row.label}: ${val}`, contentWidth - 4);
      ensureSpace(lines.length * 4.4 + 2, '2 / 4 · Customer Journey');
      doc.setFont('helvetica', row.isStrategyRow ? 'bold' : 'normal');
      doc.setFontSize(9);
      doc.setTextColor(...INK);
      doc.text(lines, margin + 2, y);
      y += lines.length * 4.3 + 1.5;
    }
    y += 4;
  }

  // =========================================================================
  // PAGE 3: EMBUDO TOFU / MOFU / BOFU
  // =========================================================================
  doc.addPage();
  drawPageChrome('3 / 4 · Embudo TOFU / MOFU / BOFU');
  writeSectionHeading(
    'Embudo de Conversión (TOFU · MOFU · BOFU)',
    'Separación estricta de Estrategia, Medios concretos, Acciones y KPI por nivel del embudo.'
  );

  const funnelTiers = [
    { key: 'tofu', title: 'TOFU · Atracción en frío', fill: [216, 228, 215] },
    { key: 'mofu', title: 'MOFU · Consideración, confianza y Leads', fill: [242, 221, 208] },
    { key: 'bofu', title: 'BOFU · Conversión, retención y fidelización ($)', fill: [243, 231, 198] },
  ];

  for (const tier of funnelTiers) {
    const data = funnelBoard[tier.key] || {};
    const fields = [
      ['Estrategia', stringifyValue(data.strategies || data.strategy)],
      ['Medios', stringifyValue(data.media || data.medios)],
      ['Acciones', stringifyValue(data.actions || data.acciones)],
      ['KPI', stringifyValue(data.kpi || data.kpis)],
    ];

    ensureSpace(44, '3 / 4 · Embudo TOFU / MOFU / BOFU');
    doc.setFillColor(...tier.fill);
    doc.rect(margin, y, contentWidth, 9, 'F');
    doc.setFont('times', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(...INK);
    doc.text(tier.title, margin + 3, y + 6);
    y += 12;

    for (const [label, value] of fields) {
      const lines = doc.splitTextToSize(`${label}: ${value}`, contentWidth - 4);
      ensureSpace(lines.length * 4.5 + 3, '3 / 4 · Embudo TOFU / MOFU / BOFU');
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(...INK);
      doc.text(lines, margin + 2, y);
      y += lines.length * 4.5 + 2.5;
    }
    y += 5;
  }

  // =========================================================================
  // PAGE 4: HOJA CORREGIDA CON PLUMA ROJA
  // =========================================================================
  doc.addPage();
  drawPageChrome('4 / 4 · Corrección Pluma Roja');
  writeSectionHeading('Hoja Corregida · Pluma Roja', grade.summaryFeedback);

  // Stamp box
  doc.setFillColor(...RED_BG);
  doc.setDrawColor(...RED);
  doc.setLineWidth(0.7);
  doc.rect(margin, y, contentWidth, 16, 'FD');
  doc.setFont('times', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(...RED);
  doc.text(`${grade.totalScore} / ${grade.maxScore}`, margin + 5, y + 10.5);
  doc.setFontSize(12);
  doc.text(`SELLO: ${grade.letterStamp.toUpperCase()}`, margin + 40, y + 10.5);
  y += 22;

  // Rubric summary
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...INK);
  doc.text('Desglose de rúbrica (100 puntos)', margin, y);
  y += 5;

  for (const item of grade.rubricItems || []) {
    const line = `${item.criterion}: ${item.score}/${item.maxScore} pts — ${item.note}`;
    const lines = doc.splitTextToSize(line, contentWidth - 4);
    ensureSpace(lines.length * 4.3 + 2, '4 / 4 · Corrección Pluma Roja');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...INK);
    doc.text(lines, margin + 2, y);
    y += lines.length * 4.3 + 2;
  }

  y += 4;
  ensureSpace(14, '4 / 4 · Corrección Pluma Roja');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...RED);
  doc.text(`Anotaciones de Pluma Roja (${(grade.redPenMarks || []).length})`, margin, y);
  y += 5;

  if (!grade.redPenMarks || grade.redPenMarks.length === 0) {
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9.5);
    doc.setTextColor(...INK);
    doc.text('Sin tachones graves. Excelente aplicación de los criterios de la maestra.', margin + 2, y);
    y += 7;
  } else {
    for (const mark of grade.redPenMarks) {
      const noteLines = doc.splitTextToSize(
        `[${mark.section}] Tachado: "${mark.crossedOut}" -> ${mark.marginNote}`,
        contentWidth - 6
      );
      ensureSpace(noteLines.length * 4.3 + 4, '4 / 4 · Corrección Pluma Roja');
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.8);
      doc.setTextColor(...RED);
      doc.text(noteLines, margin + 3, y);
      y += noteLines.length * 4.3 + 2.5;
    }
  }

  // Lo que aprendiste
  y += 4;
  ensureSpace(18, '4 / 4 · Corrección Pluma Roja');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...INK);
  doc.text('Lo que aprendiste · Mejores y peores preguntas', margin, y);
  y += 5;

  const printQuestions = (heading, list) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...MUTED);
    doc.text(heading, margin + 2, y);
    y += 4.5;
    if (!list || list.length === 0) {
      doc.setFont('helvetica', 'italic');
      doc.setTextColor(...MUTED);
      doc.text('Sin preguntas registradas en la entrevista.', margin + 4, y);
      y += 5;
      return;
    }
    for (const q of list) {
      const lines = doc.splitTextToSize(
        `(${q.score} pts · ${q.qualityLabel}) "${q.question}" — ${q.feedback || ''}`,
        contentWidth - 6
      );
      ensureSpace(lines.length * 4.2 + 3, '4 / 4 · Corrección Pluma Roja');
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.6);
      doc.setTextColor(...INK);
      doc.text(lines, margin + 4, y);
      y += lines.length * 4.2 + 2;
    }
    y += 2;
  };

  printQuestions('3 mejores preguntas:', grade.bestQuestions);
  printQuestions('3 preguntas por mejorar:', grade.worstQuestions);

  const fileName = `buyer-quest-${slugify(character.id || character.name || 'expediente')}.pdf`;
  doc.save(fileName);
  return fileName;
}
