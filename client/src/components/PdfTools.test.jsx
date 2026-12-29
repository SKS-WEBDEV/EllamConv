import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import PdfTools from './PdfTools.jsx';
import { isPageRange } from '../page-range.js';

describe('PdfTools', () => {
  it('accepts page ranges and rejects typos', () => {
    for (const ok of ['1', '1-3, 5', ' 2 - 4 ']) expect(isPageRange(ok)).toBe(true);
    for (const bad of ['', 'abc', '1-3-5', '1;2', '1,']) expect(isPageRange(bad)).toBe(false);
  });

  it('switches between merge and extract', () => {
    render(<PdfTools />);
    expect(screen.getByText('Merge').closest('button')).toBeDisabled();
    fireEvent.click(screen.getByText('Extract pages'));
    expect(screen.getByText('Extract').closest('button')).toBeDisabled();
  });
});
