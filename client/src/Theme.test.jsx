import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import Theme from './ez/Theme.jsx';

describe('Theme', () => {
  beforeEach(() => {
    vi.spyOn(Storage.prototype, 'getItem').mockReturnValue('light');
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {});
  });

  it('renders theme toggle', () => {
    render(<Theme />);
    expect(screen.getByRole('button', { name: /toggle theme/i })).toBeInTheDocument();
  });

  it('toggles theme class on document', () => {
    render(<Theme />);
    expect(document.documentElement).not.toHaveClass('dark');
    fireEvent.click(screen.getByRole('button', { name: /toggle theme/i }));
    expect(document.documentElement).toHaveClass('dark');
  });
});
