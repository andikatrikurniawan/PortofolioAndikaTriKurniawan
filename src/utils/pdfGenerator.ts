import {
  CV_DATA,
  PROFILE_DATA,
  type CertificateItem
} from '../data/portfolioData';

export interface PdfLineItem {
  text: string;
  size: number;
  bold?: boolean;
  gapAfter?: number;
}

export interface PortfolioPdfOptions {
  photoJpegBytes?: Uint8Array | null;
}

const PAGE_WIDTH = 595;
const PAGE_HEIGHT = 842;
const MARGIN_X = 46;
const RIGHT_X = PAGE_WIDTH - MARGIN_X; // 549
const CONTENT_W = RIGHT_X - MARGIN_X; // 503
const TOP_Y = 796;
const BOTTOM_Y = 48;

// Colors matching the green-accented 2-page CV design
const COLOR_SLATE_900 = '0.059 0.090 0.165';
const COLOR_SKY_700 = '0.012 0.412 0.631';
const COLOR_SLATE_700 = '0.200 0.255 0.333';
const COLOR_SLATE_600 = '0.278 0.333 0.412';
const COLOR_SLATE_500 = '0.392 0.455 0.545';
const COLOR_SLATE_200 = '0.886 0.910 0.941';
const COLOR_CV_GREEN = '0.082 0.420 0.169';
const COLOR_CV_GREEN_ACCENT = '0.110 0.490 0.192';
const COLOR_CV_RED = '0.840 0.130 0.130';
const COLOR_CV_PILL_BG = '0.820 0.835 0.855';
const COLOR_WHITE = '1.000 1.000 1.000';

function encodeWinAnsiBytes(input: string): Uint8Array {
  const bytes: number[] = [];
  for (let i = 0; i < input.length; i++) {
    const code = input.charCodeAt(i);
    if (code >= 0x20 && code <= 0x7e) {
      bytes.push(code);
    } else if (code === 0x0a || code === 0x0d || code === 0x09) {
      bytes.push(code);
    } else if (code === 0x2022) {
      bytes.push(0x95); // bullet •
    } else if (code === 0x00b7) {
      bytes.push(0xb7); // middle dot ·
    } else if (code === 0x2013) {
      bytes.push(0x96); // en dash –
    } else if (code === 0x2014) {
      bytes.push(0x97); // em dash —
    } else if (code >= 0x00a0 && code <= 0x00ff) {
      bytes.push(code);
    } else {
      bytes.push(0x20);
    }
  }
  return new Uint8Array(bytes);
}

function escapePdfString(input: string): string {
  return input
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function estimateCharWidthRatio(ch: string, bold: boolean): number {
  let ratio = 0.62;
  if ('iIljtf.,;:\'|! '.includes(ch)) {
    ratio = 0.34;
  } else if ('mwMW@%&'.includes(ch)) {
    ratio = 0.94;
  } else if (ch >= 'A' && ch <= 'Z') {
    ratio = 0.76;
  } else if (ch >= '0' && ch <= '9') {
    ratio = 0.64;
  } else if (ch === '–' || ch === '—' || ch === '-') {
    ratio = 0.48;
  }
  return (bold ? ratio * 1.1 : ratio) * 1.06;
}

export function measureHelveticaPt(text: string, fontSize: number, bold = false): number {
  let sum = 0;
  for (let i = 0; i < text.length; i++) {
    sum += estimateCharWidthRatio(text[i], bold);
  }
  return sum * fontSize;
}

export function wrapTextByWidth(
  text: string,
  fontSize: number,
  maxWidthPt: number,
  bold = false
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (!current || measureHelveticaPt(candidate, fontSize, bold) <= maxWidthPt) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }

  if (current) {
    lines.push(current);
  }
  return lines;
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines;
}

interface JpegInfo {
  width: number;
  height: number;
  colorSpace: '/DeviceRGB' | '/DeviceGray';
}

export function parseJpegInfo(bytes: Uint8Array): JpegInfo | null {
  if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) {
    return null;
  }

  let offset = 2;
  while (offset + 8 < bytes.length) {
    if (bytes[offset] !== 0xff) {
      offset++;
      continue;
    }
    const marker = bytes[offset + 1];
    if (marker === 0xff) {
      offset++;
      continue;
    }
    // Standalone markers without length
    if (marker === 0x00 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd9)) {
      offset += 2;
      continue;
    }

    const segmentLength = (bytes[offset + 2] << 8) | bytes[offset + 3];
    if (segmentLength < 2 || offset + 2 + segmentLength > bytes.length) {
      break;
    }

    // SOF0 (0xC0), SOF1 (0xC1), SOF2 (0xC2)
    if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
      if (offset + 9 < bytes.length) {
        const height = (bytes[offset + 5] << 8) | bytes[offset + 6];
        const width = (bytes[offset + 7] << 8) | bytes[offset + 8];
        const components = bytes[offset + 9];
        if (width > 0 && height > 0) {
          return {
            width,
            height,
            colorSpace: components === 1 ? '/DeviceGray' : '/DeviceRGB'
          };
        }
      }
      return null;
    }

    offset += 2 + segmentLength;
  }

  return null;
}

function concatUint8Arrays(chunks: Uint8Array[]): Uint8Array {
  let total = 0;
  for (const chunk of chunks) {
    total += chunk.byteLength;
  }
  const result = new Uint8Array(total);
  let pos = 0;
  for (const chunk of chunks) {
    result.set(chunk, pos);
    pos += chunk.byteLength;
  }
  return result;
}

export function buildCvLines(): PdfLineItem[] {
  const lines: PdfLineItem[] = [];

  lines.push({ text: CV_DATA.fullName, size: 18, bold: true, gapAfter: 4 });
  lines.push({ text: CV_DATA.roleTitle, size: 10, gapAfter: 2 });
  lines.push({
    text: `${CV_DATA.phone} · ${CV_DATA.email} · ${CV_DATA.websiteUrl}`,
    size: 8.5,
    gapAfter: 10
  });

  lines.push({ text: 'RINGKASAN PROFIL', size: 9, bold: true, gapAfter: 4 });
  for (const l of wrapTextByWidth(CV_DATA.summary, 9, CONTENT_W)) {
    lines.push({ text: l, size: 9, gapAfter: 3 });
  }
  lines.push({ text: '', size: 8, gapAfter: 6 });

  lines.push({ text: 'EDUCATION', size: 9, bold: true, gapAfter: 4 });
  lines.push({
    text: `${CV_DATA.education.institution} — ${CV_DATA.education.program} (${CV_DATA.education.period}) · IPK ${CV_DATA.education.gpa}`,
    size: 9.5,
    bold: true,
    gapAfter: 4
  });

  lines.push({ text: 'RELEVANT COURSEWORK', size: 9, bold: true, gapAfter: 4 });
  for (const course of CV_DATA.relevantCoursework) {
    lines.push({ text: course, size: 8.5, gapAfter: 2 });
  }

  lines.push({ text: 'TECHNICAL SKILLS', size: 9, bold: true, gapAfter: 4 });
  for (const group of CV_DATA.technicalSkills) {
    lines.push({ text: `${group.label}: ${group.value}`, size: 9, gapAfter: 3 });
  }

  lines.push({ text: 'WORK EXPERIENCES', size: 9, bold: true, gapAfter: 4 });
  lines.push({
    text: `${CV_DATA.workExperience.title} (${CV_DATA.workExperience.period})`,
    size: 9.5,
    bold: true,
    gapAfter: 2
  });
  for (const b of CV_DATA.workExperience.bullets) {
    lines.push({ text: b, size: 8.5, gapAfter: 2 });
  }

  lines.push({ text: 'ACADEMIC PROJECTS', size: 9, bold: true, gapAfter: 4 });
  lines.push({
    text: `${CV_DATA.academicProject.title} (${CV_DATA.academicProject.period})`,
    size: 9.5,
    bold: true,
    gapAfter: 2
  });
  lines.push({ text: CV_DATA.academicProject.description, size: 8.5, gapAfter: 4 });

  lines.push({ text: 'SOFT SKILLS', size: 9, bold: true, gapAfter: 4 });
  for (const skill of CV_DATA.softSkills) {
    lines.push({ text: skill, size: 8.5, gapAfter: 2 });
  }

  lines.push({ text: 'CERTIFICATIONS & TRAINING', size: 9, bold: true, gapAfter: 4 });
  for (const cert of CV_DATA.certifications) {
    lines.push({ text: `${cert.title} — ${cert.meta}`, size: 8.5, gapAfter: 2 });
  }

  lines.push({ text: 'PROJECTS', size: 9, bold: true, gapAfter: 4 });
  for (const proj of CV_DATA.projects) {
    lines.push({
      text: `${proj.title} (${proj.period}) · ${proj.technologies.join(' · ')} | ${proj.status}`,
      size: 9,
      bold: true,
      gapAfter: 3
    });
  }

  lines.push({ text: 'LANGUAGE', size: 9, bold: true, gapAfter: 4 });
  for (const lang of CV_DATA.languages) {
    lines.push({ text: `${lang.name} — ${lang.level}`, size: 8.5, gapAfter: 2 });
  }

  return lines;
}

class CvPdfLayoutEngine {
  public readonly pages: string[][] = [[]];
  private currentPageIdx = 0;

  private get ops(): string[] {
    return this.pages[this.currentPageIdx];
  }

  public addPage(): void {
    this.pages.push([]);
    this.currentPageIdx = this.pages.length - 1;
  }

  public drawText(
    text: string,
    x: number,
    y: number,
    size: number,
    color: string,
    bold = false
  ): void {
    const font = bold ? '/F2' : '/F1';
    this.ops.push('BT');
    this.ops.push(`${color} rg`);
    this.ops.push(`${font} ${size} Tf`);
    this.ops.push(`1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm`);
    this.ops.push(`(${escapePdfString(text)}) Tj`);
    this.ops.push('ET');
  }

  public drawInlineBoldRegular(
    boldPrefix: string,
    regularText: string,
    x: number,
    y: number,
    size: number,
    boldColor: string,
    regularColor: string
  ): void {
    this.ops.push('BT');
    this.ops.push(`1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm`);
    this.ops.push(`${boldColor} rg`);
    this.ops.push(`/F2 ${size} Tf`);
    this.ops.push(`(${escapePdfString(boldPrefix)}) Tj`);
    this.ops.push(`${regularColor} rg`);
    this.ops.push(`/F1 ${size} Tf`);
    this.ops.push(`(${escapePdfString(regularText)}) Tj`);
    this.ops.push('ET');
  }

  public drawRightAlignedText(
    text: string,
    rightX: number,
    y: number,
    size: number,
    color: string,
    bold = false
  ): void {
    const width = measureHelveticaPt(text, size, bold);
    this.drawText(text, rightX - width, y, size, color, bold);
  }

  public drawRule(x1: number, x2: number, y: number, color = COLOR_SLATE_200): void {
    this.ops.push(`${color} RG`);
    this.ops.push('0.75 w');
    this.ops.push(`${x1.toFixed(2)} ${y.toFixed(2)} m ${x2.toFixed(2)} ${y.toFixed(2)} l S`);
  }

  public drawFilledRect(
    x: number,
    y: number,
    w: number,
    h: number,
    color: string
  ): void {
    this.ops.push(`${color} rg`);
    this.ops.push(`${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re f`);
  }

  public drawCirclePath(cx: number, cy: number, r: number): void {
    const k = 0.5522847498 * r;
    this.ops.push(`${(cx + r).toFixed(2)} ${cy.toFixed(2)} m`);
    this.ops.push(
      `${(cx + r).toFixed(2)} ${(cy + k).toFixed(2)} ${(cx + k).toFixed(2)} ${(cy + r).toFixed(2)} ${cx.toFixed(2)} ${(cy + r).toFixed(2)} c`
    );
    this.ops.push(
      `${(cx - k).toFixed(2)} ${(cy + r).toFixed(2)} ${(cx - r).toFixed(2)} ${(cy + k).toFixed(2)} ${(cx - r).toFixed(2)} ${cy.toFixed(2)} c`
    );
    this.ops.push(
      `${(cx - r).toFixed(2)} ${(cy - k).toFixed(2)} ${(cx - k).toFixed(2)} ${(cy - r).toFixed(2)} ${cx.toFixed(2)} ${(cy - r).toFixed(2)} c`
    );
    this.ops.push(
      `${(cx + k).toFixed(2)} ${(cy - r).toFixed(2)} ${(cx + r).toFixed(2)} ${(cy - k).toFixed(2)} ${(cx + r).toFixed(2)} ${cy.toFixed(2)} c`
    );
  }

  public drawBulletCircle(cx: number, cy: number, r: number, color: string): void {
    this.ops.push(`${color} rg`);
    this.drawCirclePath(cx, cy, r);
    this.ops.push('f');
  }

  public drawSectionBanner(title: string, x: number, topY: number, width: number): number {
    const bannerH = 16;
    const bottomY = topY - bannerH;
    this.drawFilledRect(x, bottomY, width, bannerH, COLOR_CV_GREEN);
    this.drawText(title, x + 6, bottomY + 4.5, 9, COLOR_WHITE, true);
    return bottomY - 12;
  }

  public drawCircularPhoto(
    cx: number,
    cy: number,
    radius: number,
    jpegInfo: JpegInfo | null,
    hasPhotoImage: boolean
  ): void {
    // Red outer ring matching CV portrait
    this.ops.push(`${COLOR_CV_RED} rg`);
    this.drawCirclePath(cx, cy, radius + 2.5);
    this.ops.push('f');

    if (hasPhotoImage && jpegInfo) {
      const targetW = radius * 2;
      const targetH = targetW * (jpegInfo.height / jpegInfo.width);
      const imgX = cx - radius;
      // Align upper portion (head & shoulders) inside the circle
      const imgY = cy + radius - targetH * 0.88;

      this.ops.push('q');
      this.drawCirclePath(cx, cy, radius);
      this.ops.push('W n');
      this.ops.push(`${targetW.toFixed(2)} 0 0 ${targetH.toFixed(2)} ${imgX.toFixed(2)} ${imgY.toFixed(2)} cm`);
      this.ops.push('/Im1 Do');
      this.ops.push('Q');
    } else {
      this.ops.push('0.945 0.961 0.976 rg');
      this.drawCirclePath(cx, cy, radius);
      this.ops.push('f');
      const label = PROFILE_DATA.initials;
      const w = measureHelveticaPt(label, 14, true);
      this.drawText(label, cx - w / 2, cy - 5, 14, COLOR_SKY_700, true);
    }

    this.ops.push(`${COLOR_WHITE} RG`);
    this.ops.push('1.2 w');
    this.drawCirclePath(cx, cy, radius);
    this.ops.push('S');
  }
}

/**
 * Generates a 2-page A4 PDF 1.4 CV matching the user's green-accented layout
 * and ResumeModal (#cv-printable-sheet), including circular pas foto,
 * Contact, Education, Relevant Coursework, Technical Skills, Work Experiences,
 * Academic Projects, Soft Skills, Certifications & Training, Projects, and Language.
 */
export function generatePortfolioPdfBytes(options: PortfolioPdfOptions = {}): Uint8Array {
  const jpegInfo = options.photoJpegBytes ? parseJpegInfo(options.photoJpegBytes) : null;
  const hasPhoto = Boolean(jpegInfo && options.photoJpegBytes);

  const layout = new CvPdfLayoutEngine();
  const leftEdge = 34;
  const rightEdge = 561;
  const fullW = rightEdge - leftEdge; // 527

  // ==================== PAGE 1 ====================
  // 1. Header with circular portrait & name
  layout.drawCircularPhoto(68, 768, 30, jpegInfo, hasPhoto);
  layout.drawText(CV_DATA.fullName, 114, 779, 19, COLOR_SLATE_900, true);
  layout.drawText(CV_DATA.roleTitle, 114, 761, 11.5, COLOR_SLATE_700, false);
  layout.drawText(CV_DATA.websiteUrl, 114, 745, 8.5, COLOR_SLATE_600, false);
  layout.drawRule(leftEdge, rightEdge, 725, COLOR_SLATE_200);

  // 2. Summary paragraph
  let ySummary = 711;
  const summaryLines = wrapTextByWidth(CV_DATA.summary, 8.7, fullW);
  for (const line of summaryLines) {
    layout.drawText(line, leftEdge, ySummary, 8.7, COLOR_SLATE_700, false);
    ySummary -= 11.5;
  }
  layout.drawRule(leftEdge, rightEdge, ySummary - 2, COLOR_SLATE_200);

  const colStartY = ySummary - 14;
  const p1LeftX = leftEdge;
  const p1LeftW = 198;
  const p1RightX = 248;
  const p1RightW = rightEdge - p1RightX; // 313

  // --- Page 1 Left Column ---
  let ly = layout.drawSectionBanner('CONTACT', p1LeftX, colStartY, p1LeftW);
  layout.drawText(CV_DATA.phone, p1LeftX + 2, ly, 8.3, COLOR_SLATE_900, false);
  ly -= 13;
  layout.drawText(CV_DATA.email, p1LeftX + 2, ly, 8.2, COLOR_SLATE_900, false);
  ly -= 14;

  // EDUCATION
  ly = layout.drawSectionBanner('EDUCATION', p1LeftX, ly, p1LeftW);
  layout.drawText(CV_DATA.education.institution, p1LeftX + 2, ly, 8.8, COLOR_SLATE_900, true);
  ly -= 12;
  layout.drawText(CV_DATA.education.program, p1LeftX + 2, ly, 8.3, COLOR_SLATE_700, false);
  layout.drawRightAlignedText(CV_DATA.education.period, p1LeftX + p1LeftW - 2, ly, 8.3, COLOR_SLATE_700, false);
  ly -= 12;
  layout.drawText(`IPK : ${CV_DATA.education.gpa}`, p1LeftX + 2, ly, 8.3, COLOR_SLATE_900, true);
  ly -= 13;
  for (const hl of CV_DATA.education.highlights) {
    const hlLines = wrapTextByWidth(hl, 7.8, p1LeftW - 14);
    hlLines.forEach((line, idx) => {
      if (idx === 0) {
        layout.drawBulletCircle(p1LeftX + 5, ly + 2.5, 1.4, COLOR_SLATE_900);
      }
      layout.drawText(line, p1LeftX + 11, ly, 7.8, COLOR_SLATE_700, false);
      ly -= 10.2;
    });
    ly -= 2;
  }
  ly -= 6;

  // RELEVANT COURSEWORK
  ly = layout.drawSectionBanner('RELEVANT COURSEWORK', p1LeftX, ly, p1LeftW);
  for (const course of CV_DATA.relevantCoursework) {
    layout.drawBulletCircle(p1LeftX + 5, ly + 2.5, 1.8, COLOR_SLATE_900);
    layout.drawText(course, p1LeftX + 12, ly, 8.2, COLOR_SLATE_900, false);
    ly -= 13;
  }
  ly -= 6;

  // TECHNICAL SKILLS
  ly = layout.drawSectionBanner('TECHNICAL SKILLS', p1LeftX, ly, p1LeftW);
  for (const group of CV_DATA.technicalSkills) {
    const combined = `${group.label}: ${group.value}`;
    const skillLines = wrapTextByWidth(combined, 8, p1LeftW - 14);
    skillLines.forEach((line, idx) => {
      if (idx === 0) {
        layout.drawBulletCircle(p1LeftX + 5, ly + 2.5, 1.8, COLOR_SLATE_900);
      }
      layout.drawText(line, p1LeftX + 12, ly, 8, COLOR_SLATE_900, false);
      ly -= 10.6;
    });
    ly -= 2.5;
  }

  // --- Page 1 Right Column ---
  let ry = layout.drawSectionBanner('WORK EXPERIENCES', p1RightX, colStartY, p1RightW);
  layout.drawText(CV_DATA.workExperience.title, p1RightX + 2, ry, 8.8, COLOR_SLATE_900, true);
  layout.drawRightAlignedText(
    CV_DATA.workExperience.period,
    p1RightX + p1RightW - 2,
    ry,
    8.2,
    COLOR_SLATE_700,
    false
  );
  ry -= 6;
  layout.drawRule(p1RightX, rightEdge, ry, COLOR_SLATE_200);
  ry -= 12;

  for (const bullet of CV_DATA.workExperience.bullets) {
    const bLines = wrapTextByWidth(bullet, 8.2, p1RightW - 16);
    bLines.forEach((line, idx) => {
      if (idx === 0) {
        layout.drawBulletCircle(p1RightX + 6, ry + 2.5, 2.2, COLOR_SLATE_500);
      }
      layout.drawText(line, p1RightX + 14, ry, 8.2, COLOR_SLATE_900, false);
      ry -= 11;
    });
    ry -= 3;
  }
  ry -= 8;

  // ACADEMIC PROJECTS
  ry = layout.drawSectionBanner('ACADEMIC PROJECTS', p1RightX, ry, p1RightW);
  const acadPeriodW = measureHelveticaPt(CV_DATA.academicProject.period, 8.2, false);
  const acadTitleLines = wrapTextByWidth(
    CV_DATA.academicProject.title,
    8.8,
    p1RightW - acadPeriodW - 16,
    true
  );
  acadTitleLines.forEach((line, idx) => {
    layout.drawText(line, p1RightX + 2, ry, 8.8, COLOR_SLATE_900, true);
    if (idx === 0) {
      layout.drawRightAlignedText(
        CV_DATA.academicProject.period,
        p1RightX + p1RightW - 2,
        ry,
        8.2,
        COLOR_SLATE_700,
        false
      );
    }
    ry -= 11.5;
  });
  layout.drawRule(p1RightX, rightEdge, ry + 4, COLOR_SLATE_200);
  ry -= 8;

  const acadDescLines = wrapTextByWidth(CV_DATA.academicProject.description, 8.2, p1RightW - 4);
  for (const line of acadDescLines) {
    layout.drawText(line, p1RightX + 2, ry, 8.2, COLOR_SLATE_900, false);
    ry -= 11;
  }
  ry -= 10;

  // SOFT SKILLS
  ry = layout.drawSectionBanner('SOFT SKILLS', p1RightX, ry, p1RightW);
  for (const skill of CV_DATA.softSkills) {
    const sLines = wrapTextByWidth(skill, 8.2, p1RightW - 16);
    sLines.forEach((line, idx) => {
      if (idx === 0) {
        layout.drawBulletCircle(p1RightX + 6, ry + 2.5, 2.2, COLOR_CV_GREEN_ACCENT);
      }
      layout.drawText(line, p1RightX + 14, ry, 8.2, COLOR_SLATE_900, false);
      ry -= 11;
    });
    ry -= 3;
  }

  // ==================== PAGE 2 ====================
  layout.addPage();
  const p2TopY = 804;
  const p2LeftX = leftEdge;
  const p2LeftW = 206;
  const p2RightX = 258;
  const p2RightW = rightEdge - p2RightX; // 303

  // --- Page 2 Left Column: CERTIFICATIONS & TRAINING ---
  let p2ly = layout.drawSectionBanner('CERTIFICATIONS & TRAINING', p2LeftX, p2TopY, p2LeftW);
  for (const cert of CV_DATA.certifications) {
    const titleLines = wrapTextByWidth(cert.title, 8.6, p2LeftW - 14, true);
    titleLines.forEach((line, idx) => {
      if (idx === 0) {
        layout.drawBulletCircle(p2LeftX + 5, p2ly + 2.5, 2, COLOR_SLATE_900);
      }
      layout.drawText(line, p2LeftX + 12, p2ly, 8.6, COLOR_SLATE_900, true);
      p2ly -= 11;
    });

    const metaLines = wrapTextByWidth(cert.meta, 7.8, p2LeftW - 14);
    for (const line of metaLines) {
      layout.drawText(line, p2LeftX + 12, p2ly, 7.8, COLOR_SLATE_600, false);
      p2ly -= 10;
    }

    const descLines = wrapTextByWidth(cert.description, 7.8, p2LeftW - 14);
    for (const line of descLines) {
      layout.drawText(line, p2LeftX + 12, p2ly, 7.8, COLOR_SLATE_700, false);
      p2ly -= 10;
    }
    p2ly -= 7;
  }

  // --- Page 2 Right Column: PROJECTS + LANGUAGE ---
  let p2ry = layout.drawSectionBanner('PROJECTS', p2RightX, p2TopY, p2RightW);
  for (const proj of CV_DATA.projects) {
    layout.drawText(proj.title, p2RightX + 2, p2ry, 8.8, COLOR_SLATE_900, true);
    layout.drawRightAlignedText(proj.period, rightEdge - 2, p2ry, 8.2, COLOR_SLATE_700, false);
    p2ry -= 5;
    layout.drawRule(p2RightX, rightEdge, p2ry, COLOR_SLATE_200);
    p2ry -= 11;

    for (const bullet of proj.bullets) {
      const bLines = wrapTextByWidth(bullet, 8.1, p2RightW - 16);
      bLines.forEach((line, idx) => {
        if (idx === 0) {
          layout.drawBulletCircle(p2RightX + 6, p2ry + 2.5, 2.2, COLOR_SLATE_500);
        }
        layout.drawText(line, p2RightX + 14, p2ry, 8.1, COLOR_SLATE_900, false);
        p2ry -= 10.6;
      });
      p2ry -= 2;
    }

    // Tech & Status Pill Bar matching PDF
    const pillH = 16;
    p2ry -= 2;
    layout.drawFilledRect(p2RightX + 12, p2ry - pillH + 10, p2RightW - 20, pillH, COLOR_CV_PILL_BG);
    layout.drawText(
      proj.technologies.join(' · '),
      p2RightX + 20,
      p2ry - 1.5,
      8,
      COLOR_SLATE_900,
      true
    );
    layout.drawRightAlignedText(
      `|   ${proj.status}`,
      rightEdge - 18,
      p2ry - 1.5,
      8,
      COLOR_SLATE_900,
      true
    );
    p2ry -= pillH + 10;
  }

  p2ry -= 4;
  p2ry = layout.drawSectionBanner('LANGUAGE', p2RightX, p2ry, p2RightW);
  for (const lang of CV_DATA.languages) {
    layout.drawBulletCircle(p2RightX + 6, p2ry + 2.5, 2, COLOR_SLATE_900);
    layout.drawText(lang.name, p2RightX + 14, p2ry, 8.8, COLOR_SLATE_900, true);
    p2ry -= 11.5;
    layout.drawText(lang.level, p2RightX + 14, p2ry, 8.2, COLOR_SLATE_700, false);
    p2ry -= 15;
  }

  // Assemble PDF binary objects cleanly (supports multi-page + JPEG XObject)
  const pageCount = layout.pages.length;
  // Object numbering:
  // 1: Catalog, 2: Pages, 3: Font F1, 4: Font F2
  // Optional 5: Image XObject (/Im1) if hasPhoto
  // Then for each page i: Page object + Contents stream object
  const imageObjId = hasPhoto ? 5 : null;
  const firstPageObjId = hasPhoto ? 6 : 5;
  const pageObjIds: number[] = [];

  for (let i = 0; i < pageCount; i++) {
    pageObjIds.push(firstPageObjId + i * 2);
  }

  const objects: Uint8Array[] = [];

  objects.push(
    encodeWinAnsiBytes('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n')
  );
  objects.push(
    encodeWinAnsiBytes(
      `2 0 obj\n<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageCount} >>\nendobj\n`
    )
  );
  objects.push(
    encodeWinAnsiBytes(
      '3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n'
    )
  );
  objects.push(
    encodeWinAnsiBytes(
      '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n'
    )
  );

  if (hasPhoto && jpegInfo && options.photoJpegBytes && imageObjId) {
    const imgHeader = encodeWinAnsiBytes(
      `${imageObjId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${jpegInfo.width} /Height ${jpegInfo.height} /ColorSpace ${jpegInfo.colorSpace} /BitsPerComponent 8 /Filter /DCTDecode /Length ${options.photoJpegBytes.byteLength} >>\nstream\n`
    );
    const imgFooter = encodeWinAnsiBytes('\nendstream\nendobj\n');
    objects.push(concatUint8Arrays([imgHeader, options.photoJpegBytes, imgFooter]));
  }

  const xObjectRes = imageObjId ? ` /XObject << /Im1 ${imageObjId} 0 R >>` : '';

  for (let i = 0; i < pageCount; i++) {
    const pageId = firstPageObjId + i * 2;
    const contentId = pageId + 1;
    const streamBytes = encodeWinAnsiBytes(layout.pages[i].join('\n'));

    objects.push(
      encodeWinAnsiBytes(
        `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >>${xObjectRes} >> /Contents ${contentId} 0 R >>\nendobj\n`
      )
    );
    objects.push(
      concatUint8Arrays([
        encodeWinAnsiBytes(`${contentId} 0 obj\n<< /Length ${streamBytes.byteLength} >>\nstream\n`),
        streamBytes,
        encodeWinAnsiBytes('\nendstream\nendobj\n')
      ])
    );
  }

  const chunks: Uint8Array[] = [encodeWinAnsiBytes('%PDF-1.4\n')];
  let byteOffset = chunks[0].byteLength;
  const offsets: number[] = [0];

  for (const objBytes of objects) {
    offsets.push(byteOffset);
    chunks.push(objBytes);
    byteOffset += objBytes.byteLength;
  }

  const xrefStart = byteOffset;
  const xrefLines = [`xref\n0 ${objects.length + 1}\n`, '0000000000 65535 f \n'];
  for (let i = 1; i <= objects.length; i++) {
    xrefLines.push(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }
  xrefLines.push(
    `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`
  );
  chunks.push(encodeWinAnsiBytes(xrefLines.join('')));

  return concatUint8Arrays(chunks);
}

async function fetchProfilePhotoJpeg(): Promise<Uint8Array | null> {
  if (typeof fetch !== 'function' || !PROFILE_DATA.photoUrl) {
    return null;
  }
  try {
    const res = await fetch(PROFILE_DATA.photoUrl);
    if (!res.ok) return null;
    const buffer = await res.arrayBuffer();
    return new Uint8Array(buffer);
  } catch {
    return null;
  }
}

export async function downloadPortfolioPdf(): Promise<void> {
  const photoJpegBytes = await fetchProfilePhotoJpeg();
  const bytes = generatePortfolioPdfBytes({ photoJpegBytes });
  const arrayBuffer = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(arrayBuffer).set(bytes);
  const blob = new Blob([arrayBuffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'CV_Andika_Tri_Kurniawan.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Generates a valid A4 Landscape (842 x 595 pt) PDF 1.4 certificate document
 * with decorative frame borders, recipient name, program title, issuer, and topics.
 */
export function generateCertificatePdfBytes(cert: CertificateItem): Uint8Array {
  const ops: string[] = [];

  // Outer navy border & inner accent border
  ops.push('0.059 0.090 0.165 RG');
  ops.push('2.5 w');
  ops.push('36 36 770 523 re S');
  ops.push('0.008 0.518 0.780 RG');
  ops.push('1 w');
  ops.push('46 46 750 503 re S');

  // Text content
  ops.push('BT');
  ops.push('0.008 0.518 0.780 rg');
  ops.push('/F2 11 Tf');
  ops.push('1 0 0 1 78 500 Tm');
  ops.push(
    `(${escapePdfString(cert.credentialStatus.toUpperCase())} | ${escapePdfString(cert.credentialCode)}) Tj`
  );

  ops.push('0.059 0.090 0.165 rg');
  ops.push('/F2 24 Tf');
  ops.push('1 0 0 1 78 462 Tm');
  ops.push('(SERTIFIKAT & REKAM PELATIHAN) Tj');

  ops.push('0.278 0.333 0.412 rg');
  ops.push('/F1 12 Tf');
  ops.push('1 0 0 1 78 424 Tm');
  ops.push('(Diberikan sebagai bukti dokumentasi kompetensi kepada:) Tj');

  ops.push('0.059 0.090 0.165 rg');
  ops.push('/F2 26 Tf');
  ops.push('1 0 0 1 78 386 Tm');
  ops.push(`(${escapePdfString(PROFILE_DATA.name)}) Tj`);

  ops.push('0.278 0.333 0.412 rg');
  ops.push('/F1 11 Tf');
  ops.push('1 0 0 1 78 358 Tm');
  ops.push(
    `(${escapePdfString(PROFILE_DATA.program)} - ${escapePdfString(PROFILE_DATA.institution)}) Tj`
  );

  ops.push('0.059 0.090 0.165 rg');
  ops.push('/F2 16 Tf');
  let y = 312;
  for (const titleLine of wrapText(cert.title, 66)) {
    ops.push(`1 0 0 1 78 ${y} Tm`);
    ops.push(`(${escapePdfString(titleLine)}) Tj`);
    y -= 22;
  }

  ops.push('0.200 0.255 0.333 rg');
  ops.push('/F1 11.5 Tf');
  y -= 8;
  for (const summaryLine of wrapText(cert.summary, 86)) {
    ops.push(`1 0 0 1 78 ${y} Tm`);
    ops.push(`(${escapePdfString(summaryLine)}) Tj`);
    y -= 17;
  }

  ops.push('0.008 0.518 0.780 rg');
  ops.push('/F2 10.5 Tf');
  ops.push(`1 0 0 1 78 ${Math.max(150, y - 16)} Tm`);
  ops.push(`(Materi Utama: ${escapePdfString(cert.topics.join(' | '))}) Tj`);

  ops.push('0.278 0.333 0.412 rg');
  ops.push('/F1 10.5 Tf');
  ops.push('1 0 0 1 78 96 Tm');
  ops.push(`(Penyelenggara: ${escapePdfString(cert.issuer)}) Tj`);
  ops.push('1 0 0 1 78 78 Tm');
  ops.push(
    `(Tahun: ${escapePdfString(cert.date)} | Kode Referensi: ${escapePdfString(cert.credentialCode)}) Tj`
  );
  ops.push('ET');

  const streamBytes = encodeWinAnsiBytes(ops.join('\n'));
  const objects: Uint8Array[] = [
    encodeWinAnsiBytes('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n'),
    encodeWinAnsiBytes('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n'),
    encodeWinAnsiBytes(
      '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n'
    ),
    encodeWinAnsiBytes(
      '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n'
    ),
    encodeWinAnsiBytes(
      '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n'
    ),
    concatUint8Arrays([
      encodeWinAnsiBytes(`6 0 obj\n<< /Length ${streamBytes.byteLength} >>\nstream\n`),
      streamBytes,
      encodeWinAnsiBytes('\nendstream\nendobj\n')
    ])
  ];

  const chunks: Uint8Array[] = [encodeWinAnsiBytes('%PDF-1.4\n')];
  let byteOffset = chunks[0].byteLength;
  const offsets: number[] = [0];

  for (const objBytes of objects) {
    offsets.push(byteOffset);
    chunks.push(objBytes);
    byteOffset += objBytes.byteLength;
  }

  const xrefStart = byteOffset;
  const xrefLines = [`xref\n0 ${objects.length + 1}\n`, '0000000000 65535 f \n'];
  for (let i = 1; i <= objects.length; i++) {
    xrefLines.push(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }
  xrefLines.push(
    `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`
  );
  chunks.push(encodeWinAnsiBytes(xrefLines.join('')));

  return concatUint8Arrays(chunks);
}

export function createCertificatePdfBlobUrl(cert: CertificateItem): string {
  const bytes = generateCertificatePdfBytes(cert);
  const arrayBuffer = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(arrayBuffer).set(bytes);
  const blob = new Blob([arrayBuffer], { type: 'application/pdf' });
  return URL.createObjectURL(blob);
}

export function downloadCertificatePdf(cert: CertificateItem): void {
  const url = createCertificatePdfBlobUrl(cert);
  const link = document.createElement('a');
  link.href = url;
  link.download = cert.pdfFilename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
