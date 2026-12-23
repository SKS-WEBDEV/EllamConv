import { mergePdfs, extractPages } from './pdf-tools.js';
import { sanitizeHtml } from './text-tools.js';
import { rasterizeSvg } from './svg-tools.js';

const SUPPORTED_ACTIONS = [
  'pdf-merge',
  'pdf-extract',
  'markdown-to-pdf',
  'svg-to-png',
];

export async function convertBrowserJob(job) {
  const { action, jobId } = job;
  if (!SUPPORTED_ACTIONS.includes(action)) {
    throw new Error(`unknown action: ${action}`);
  }

  try {
    if (action === 'pdf-merge') {
      const { buffer } = await mergePdfs(job.buffers || []);
      return { status: 'done', jobId, buffer, mime: 'application/pdf' };
    }

    if (action === 'pdf-extract') {
      const { buffer } = await extractPages(job.buffer, job.range || '1');
      return { status: 'done', jobId, buffer, mime: 'application/pdf' };
    }

    if (action === 'markdown-to-pdf') {
      const safeHtml = sanitizeHtml(job.text || '');
      const dataUrl = `data:text/html;charset=utf-8,${encodeURIComponent(safeHtml)}`;
      return { status: 'done', jobId, buffer: new TextEncoder().encode(dataUrl), mime: 'text/html' };
    }

    if (action === 'svg-to-png') {
      const dataUrl = await rasterizeSvg(job.svg, job.width || 100, job.height || 100);
      return { status: 'done', jobId, buffer: new TextEncoder().encode(dataUrl), mime: 'image/png' };
    }
  } catch (err) {
    return { status: 'error', jobId, message: err.message };
  }

  return { status: 'error', jobId, message: 'unsupported action' };
}
