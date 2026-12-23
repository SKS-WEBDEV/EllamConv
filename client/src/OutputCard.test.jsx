import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import OutputCard from './OutputCard.jsx';

describe('OutputCard', () => {
  it('renders result file name', () => {
    render(<OutputCard result={{ filename: 'result.png', url: 'data:image/png;base64,abc', mime: 'image/png' }} />);
    expect(screen.getByText('result.png')).toBeInTheDocument();
  });

  it('renders download link', () => {
    render(<OutputCard result={{ filename: 'result.png', url: 'data:image/png;base64,abc', mime: 'image/png' }} />);
    const link = screen.getByText(/download/i);
    expect(link).toHaveAttribute('href', 'data:image/png;base64,abc');
  });
});
