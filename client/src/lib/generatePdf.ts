// UAE Polo Federation — PDF Generator for Form Submissions
// Uses jsPDF to generate a branded PDF receipt of the submitted form data
import { jsPDF } from 'jspdf';
import { FormConfig, FormField } from '@/lib/formsData';

const NAVY = '#1A2B6D';
const GOLD = '#C5A55A';
const GRAY = '#666666';
const LIGHT_GRAY = '#E8E4D8';

function hexToRgb(hex: string): [number, number, number] {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return [r, g, b];
}

export function generateFormPdf(
  form: FormConfig,
  values: Record<string, any>,
  referenceNumber: string,
  visibleFields: FormField[]
) {
  const doc = new jsPDF('p', 'mm', 'a4');
  const pageWidth = 210;
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  // ─── Header Band ───
  doc.setFillColor(...hexToRgb(NAVY));
  doc.rect(0, 0, pageWidth, 36, 'F');

  // Gold accent line
  doc.setFillColor(...hexToRgb(GOLD));
  doc.rect(0, 36, pageWidth, 1.5, 'F');

  // Header text
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text('UAE POLO FEDERATION', margin, 14);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('Form Submission Receipt', margin, 24);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text('Digital Governance Portal', margin, 30);

  // Reference number on right
  doc.setFontSize(8);
  doc.text('Reference:', pageWidth - margin - 40, 14);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text(referenceNumber, pageWidth - margin - 40, 22);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  const now = new Date();
  doc.text(now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }), pageWidth - margin - 40, 28);

  y = 46;

  // ─── Form Title ───
  doc.setTextColor(...hexToRgb(NAVY));
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text(form.title, margin, y);
  y += 6;

  // Gold underline
  doc.setDrawColor(...hexToRgb(GOLD));
  doc.setLineWidth(0.5);
  doc.line(margin, y, margin + 30, y);
  y += 6;

  // HPA Reference
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...hexToRgb(GRAY));
  doc.text(`HPA Reference: ${form.hpaReference}`, margin, y);
  y += 4;
  doc.text(`Category: ${form.category}`, margin, y);
  y += 8;

  // ─── Form Fields ───
  doc.setDrawColor(...hexToRgb(LIGHT_GRAY));

  for (const field of visibleFields) {
    // Skip section headers, html blocks
    if (field.type === 'html') continue;

    // Check if we need a new page
    if (y > 270) {
      doc.addPage();
      y = margin;
    }

    if (field.type === 'section') {
      // Section header
      y += 4;
      doc.setFillColor(...hexToRgb(NAVY));
      doc.rect(margin, y - 3, contentWidth, 7, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'bold');
      doc.text(field.label, margin + 3, y + 1.5);
      y += 10;
      continue;
    }

    // Field label
    doc.setTextColor(...hexToRgb(GRAY));
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.text(field.label + (field.required ? ' *' : ''), margin, y);
    y += 4;

    // Field value
    const val = values[field.name];
    let displayValue = '—';
    if (val !== undefined && val !== null && val !== '') {
      if (typeof val === 'boolean') {
        displayValue = val ? 'Yes' : 'No';
      } else if (val === 'file-selected') {
        displayValue = '[File attached]';
      } else {
        displayValue = String(val);
      }
    }

    doc.setTextColor(...hexToRgb(NAVY));
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');

    // Handle long text wrapping
    const lines = doc.splitTextToSize(displayValue, contentWidth);
    doc.text(lines, margin, y);
    y += lines.length * 4.5;

    // Separator line
    doc.setLineWidth(0.2);
    doc.setDrawColor(...hexToRgb(LIGHT_GRAY));
    doc.line(margin, y + 1, margin + contentWidth, y + 1);
    y += 5;
  }

  // ─── Payment Section (if applicable) ───
  if (form.fee) {
    if (y > 250) {
      doc.addPage();
      y = margin;
    }
    y += 4;
    doc.setFillColor(...hexToRgb(GOLD));
    doc.rect(margin, y - 3, contentWidth, 7, 'F');
    doc.setTextColor(...hexToRgb(NAVY));
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text('Payment Information', margin + 3, y + 1.5);
    y += 10;

    doc.setTextColor(...hexToRgb(GRAY));
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.text(form.fee.label, margin, y);
    y += 4;
    doc.setTextColor(...hexToRgb(NAVY));
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text(`AED ${form.fee.amount.toLocaleString()}`, margin, y);
    y += 6;
    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...hexToRgb(GRAY));
    doc.text('Processed via Stripe · 3.5% processing fee applies', margin, y);
    y += 8;
  }

  // ─── Notifications Section ───
  if (form.notifications.length > 0) {
    if (y > 260) {
      doc.addPage();
      y = margin;
    }
    doc.setTextColor(...hexToRgb(GRAY));
    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.text('Email Notifications Sent:', margin, y);
    y += 4;
    doc.setFont('helvetica', 'normal');
    for (const n of form.notifications) {
      doc.text(`To: ${n.to} — Subject: ${n.subject}`, margin + 2, y);
      y += 3.5;
    }
    y += 4;
  }

  // ─── Footer ───
  const footerY = 285;
  doc.setFillColor(...hexToRgb(NAVY));
  doc.rect(0, footerY - 4, pageWidth, 20, 'F');
  doc.setFillColor(...hexToRgb(GOLD));
  doc.rect(0, footerY - 4, pageWidth, 1, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(7);
  doc.setFont('helvetica', 'normal');
  doc.text('UAE Polo Federation · Digital Governance Portal · HPA Compliant', margin, footerY + 2);
  doc.text(`Generated: ${now.toISOString().slice(0, 19).replace('T', ' ')} · ${referenceNumber}`, margin, footerY + 6);
  doc.text('This document is a receipt of your form submission. Please retain for your records.', margin, footerY + 10);

  // Save
  doc.save(`UAEPF-${form.id}-${referenceNumber}.pdf`);
}
