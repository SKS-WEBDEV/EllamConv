import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import ConvertButton from './ConvertButton.jsx';

describe('ConvertButton', () => {
  it('renders convert button', () => {
    render(<ConvertButton onConvert={vi.fn()} />);
    expect(screen.getByText(/convert all/i)).toBeInTheDocument();
  });

  it('is disabled when converting', () => {
    render(<ConvertButton onConvert={vi.fn()} isConverting />);
    expect(screen.getByText(/converting/i)).toBeDisabled();
  });

  it('calls onConvert when clicked', () => {
    const onConvert = vi.fn();
    render(<ConvertButton onConvert={onConvert} />);
    fireEvent.click(screen.getByText(/convert all/i));
    expect(onConvert).toHaveBeenCalled();
  });
});
