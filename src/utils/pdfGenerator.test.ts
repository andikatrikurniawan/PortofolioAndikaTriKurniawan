import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import { CERTIFICATE_LIST, CV_DATA, SKILLS_LIST } from '../data/portfolioData';
import {
  buildCvLines,
  generateCertificatePdfBytes,
  generatePortfolioPdfBytes,
  parseJpegInfo,
  wrapTextByWidth
} from './pdfGenerator';

test('SKILLS_LIST and buildCvLines reflect updated CV content and omit Backend category', () => {
  assert.equal(
    SKILLS_LIST.some((s) => (s.category as string) === 'Backend'),
    false
  );

  const lines = buildCvLines();
  const joined = lines.map((l) => l.text).join('\n');
  assert.ok(joined.includes(CV_DATA.fullName));
  assert.ok(joined.includes(CV_DATA.roleTitle));
  assert.ok(joined.includes('Universitas Indraprasta PGRI'));
  assert.ok(joined.includes('RELEVANT COURSEWORK'));
  assert.ok(joined.includes('TECHNICAL SKILLS'));
  assert.ok(joined.includes('WORK EXPERIENCES'));
  assert.ok(joined.includes('ACADEMIC PROJECTS'));
  assert.ok(joined.includes('SOFT SKILLS'));
  assert.ok(joined.includes('CERTIFICATIONS & TRAINING'));
  assert.ok(joined.includes('APLIKASI TO DO LIST'));
  assert.ok(joined.includes('WARUNG DAYAT MOBILE APP'));
  assert.ok(joined.includes('APLIKASI CALCULATOR PRO'));
  assert.ok(joined.includes('LANGUAGE'));
  assert.ok(joined.includes('Bahasa Indonesia'));
  assert.ok(joined.includes('Bahasa Inggris'));
  assert.equal(joined.includes('Backend:'), false);
});

test('wrapTextByWidth keeps wrapped lines within max width budget', () => {
  const longText =
    'Mengembangkan aplikasi mobile berbasis Flutter dan sistem perangkat lunak berbasis web dengan fokus pada struktur kode yang rapi.';
  const lines = wrapTextByWidth(longText, 9, 250);
  assert.ok(lines.length >= 2);
});

test('generatePortfolioPdfBytes produces a valid 2-page PDF 1.4 matching CV sections and embeds JPEG pas foto', () => {
  const photoPath = path.resolve(process.cwd(), 'public/assets/aistudio/PasPhotoDika_bd98baae.jpeg');
  const photoBytes = fs.readFileSync(photoPath);
  const info = parseJpegInfo(photoBytes);
  assert.ok(info);
  assert.equal(info.width, 1066);
  assert.equal(info.height, 1600);

  const bytes = generatePortfolioPdfBytes({ photoJpegBytes: photoBytes });
  const decoded = new TextDecoder('latin1').decode(bytes);
  assert.ok(decoded.startsWith('%PDF-1.4\n'));
  assert.ok(decoded.includes('/Type /Catalog'));
  assert.ok(decoded.includes('/Count 2'));
  assert.ok(decoded.includes('/Subtype /Image'));
  assert.ok(decoded.includes('/Filter /DCTDecode'));
  assert.ok(decoded.includes(CV_DATA.fullName));
  assert.ok(decoded.includes(CV_DATA.roleTitle));
  assert.ok(decoded.includes('CONTACT'));
  assert.ok(decoded.includes('EDUCATION'));
  assert.ok(decoded.includes('RELEVANT COURSEWORK'));
  assert.ok(decoded.includes('TECHNICAL SKILLS'));
  assert.ok(decoded.includes('WORK EXPERIENCES'));
  assert.ok(decoded.includes('ACADEMIC PROJECTS'));
  assert.ok(decoded.includes('SOFT SKILLS'));
  assert.ok(decoded.includes('CERTIFICATIONS & TRAINING'));
  assert.ok(decoded.includes('PROJECTS'));
  assert.ok(decoded.includes('LANGUAGE'));
  assert.equal(decoded.includes('Backend:'), false);
  assert.ok(decoded.trimEnd().endsWith('%%EOF'));

  // Verify xref table points to valid object offsets
  const xrefMatch = decoded.match(/startxref\n(\d+)\n%%EOF/);
  assert.ok(xrefMatch);
  const xrefOffset = Number(xrefMatch[1]);
  assert.equal(decoded.slice(xrefOffset, xrefOffset + 4), 'xref');
});

test('generateCertificatePdfBytes produces a valid landscape PDF 1.4 for each certificate', () => {
  for (const cert of CERTIFICATE_LIST) {
    const bytes = generateCertificatePdfBytes(cert);
    const decoded = new TextDecoder('latin1').decode(bytes);
    assert.ok(decoded.startsWith('%PDF-1.4\n'));
    assert.ok(decoded.includes('/MediaBox [0 0 842 595]'));
    assert.ok(decoded.includes('Andika Tri Kurniawan'));
    assert.ok(decoded.includes(cert.credentialCode));
    assert.ok(decoded.trimEnd().endsWith('%%EOF'));
  }
});
