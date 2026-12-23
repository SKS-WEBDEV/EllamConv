import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import QueueRow from './QueueRow.jsx';

describe('QueueRow', () => {
  it('renders file name', () => {
    const file = { name: 'document.pdf', size: 1024 };
    render(<QueueRow item={{ id: '1', file, status: 'queued', progress: 0 }} />);
    expect(screen.getByText('document.pdf')).toBeInTheDocument();
  });

  it('renders status text', () => {
    render(<QueueRow item={{ id: '1', file: { name: 'a.txt' }, status: 'converting', progress: 50 }} />);
    expect(screen.getByText('converting')).toBeInTheDocument();
  });

  it('renders progress percentage', () => {
    render(<QueueRow item={{ id: '1', file: { name: 'a.txt' }, status: 'converting', progress: 50 }} />);
    expect(screen.getByText('50%')).toBeInTheDocument();
  });

  it('calls onRemove when Remove button clicked', () => {
    const onRemove = vi.fn();
    render(<QueueRow item={{ id: '1', file: { name: 'a.txt' }, status: 'queued', progress: 0 }} onRemove={onRemove} />);
    const btn = screen.getByText(/remove/i);
    btn.click();
    expect(onRemove).toHaveBeenCalledWith('1');
  });
});
