import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { PDFDocument } from 'pdf-lib';

async function makePdf(text = 'page') {
  const doc = await PDFDocument.create();
  const page = doc.addPage();
  page.drawText(text);
  return doc.save();
}

describe('browser-conversion', () => {
  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('exports a convertBrowserJob function', async () => {
    const mod = await import('./browser-conversion.js');
    expect(typeof mod.convertBrowserJob).toBe('function');
  });

  it('handles pdf-merge action', async () => {
    const mod = await import('./browser-conversion.js');
    const pdfA = await makePdf('page A');
    const pdfB = await makePdf('page B');
    const result = await mod.convertBrowserJob({
      action: 'pdf-merge',
      jobId: 'j1',
      buffers: [pdfA, pdfB],
    });
    expect(result.status).toBe('done');
    expect(result.jobId).toBe('j1');
    const merged = await PDFDocument.load(result.buffer);
    expect(merged.getPageCount()).toBe(2);
  });

  it('handles pdf-extract action', async () => {
    const mod = await import('./browser-conversion.js');
    const pdfA = await makePdf('page A');
    const pdfB = await makePdf('page B');
    const merged = await (await import('./pdf-tools.js')).mergePdfs([pdfA, pdfB]);
    const result = await mod.convertBrowserJob({
      action: 'pdf-extract',
      jobId: 'j2',
      buffer: merged.buffer,
      range: '1',
    });
    expect(result.status).toBe('done');
    expect(result.jobId).toBe('j2');
    const extracted = await PDFDocument.load(result.buffer);
    expect(extracted.getPageCount()).toBe(1);
  });

  it('handles markdown-to-pdf action', async () => {
    const mod = await import('./browser-conversion.js');
    const result = await mod.convertBrowserJob({
      action: 'markdown-to-pdf',
      jobId: 'j3',
      text: '# Hello',
    });
    expect(result.status).toBe('done');
    expect(result.jobId).toBe('j3');
  });

  it('throws on unknown action', async () => {
    const mod = await import('./browser-conversion.js');
    await expect(
      mod.convertBrowserJob({ action: 'bogus', jobId: 'j5' })
    ).rejects.toThrow('unknown action');
  });
});
