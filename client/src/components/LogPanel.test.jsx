import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import LogPanel from './LogPanel.jsx';

describe('LogPanel', () => {
  it('renders empty state when no logs', () => {
    render(<LogPanel />);
    expect(screen.getByText('No logs yet.')).toBeInTheDocument();
  });

  it('renders log entries', () => {
    const logs = [
      {
        timestamp: '2026-12-25T10:00:00.000Z',
        level: 'info',
        message: 'File added',
        details: { file: 'test.png', action: 'add_files' },
      },
      {
        timestamp: '2026-12-25T10:01:00.000Z',
        level: 'error',
        message: 'Conversion failed',
        details: { file: 'bad.xyz', error: 'Unsupported format', action: 'convert_error' },
      },
    ];
    render(<LogPanel logs={logs} />);
    expect(screen.getByText('File added')).toBeInTheDocument();
    expect(screen.getByText('Conversion failed')).toBeInTheDocument();
    expect(screen.getByText(/test\.png/)).toBeInTheDocument();
    expect(screen.getByText(/bad\.xyz/)).toBeInTheDocument();
    expect(screen.getByText(/Unsupported format/)).toBeInTheDocument();
  });

  it('shows info level badge', () => {
    render(<LogPanel logs={[{ timestamp: '2026-12-25T10:00:00.000Z', level: 'info', message: 'Info message', details: {} }]} />);
    expect(screen.getByText('INFO')).toBeInTheDocument();
  });

  it('shows warn level badge', () => {
    render(<LogPanel logs={[{ timestamp: '2026-12-25T10:00:00.000Z', level: 'warn', message: 'Warning message', details: {} }]} />);
    expect(screen.getByText('WARN')).toBeInTheDocument();
  });

  it('shows error level badge', () => {
    render(<LogPanel logs={[{ timestamp: '2026-12-25T10:00:00.000Z', level: 'error', message: 'Error message', details: {} }]} />);
    expect(screen.getByText('ERROR')).toBeInTheDocument();
  });

  it('shows clear logs button', () => {
    render(<LogPanel logs={[{ timestamp: '2026-12-25T10:00:00.000Z', level: 'info', message: 'Test', details: {} }]} onClear={() => {}} />);
    expect(screen.getByText('Clear Logs')).toBeInTheDocument();
  });
});
