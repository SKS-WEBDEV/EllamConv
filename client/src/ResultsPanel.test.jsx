import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import ResultsPanel from './ResultsPanel.jsx';

describe('ResultsPanel', () => {
  const results = [
    { jobId: '1', filename: 'result.png', url: 'data:image/png;base64,abc', mime: 'image/png' },
  ];

  it('renders result cards', () => {
    render(<ResultsPanel results={results} />);
    expect(screen.getByText('result.png')).toBeInTheDocument();
  });

  it('renders empty state when no results', () => {
    render(<ResultsPanel results={[]} />);
    expect(screen.getByText(/no results/i)).toBeInTheDocument();
  });
});
