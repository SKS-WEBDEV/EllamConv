import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import QueueList from './QueueList.jsx';

describe('QueueList', () => {
  const items = [
    { id: '1', file: { name: 'a.txt' }, status: 'queued', progress: 0 },
    { id: '2', file: { name: 'b.txt' }, status: 'done', progress: 100 },
  ];

  it('renders all queue items', () => {
    render(<QueueList items={items} onRemove={vi.fn()} />);
    expect(screen.getByText('a.txt')).toBeInTheDocument();
    expect(screen.getByText('b.txt')).toBeInTheDocument();
  });

  it('calls onRemove for each item', () => {
    const onRemove = vi.fn();
    render(<QueueList items={items} onRemove={onRemove} />);
    const buttons = screen.getAllByText(/remove/i);
    fireEvent.click(buttons[0]);
    expect(onRemove).toHaveBeenCalledWith('1');
  });
});
