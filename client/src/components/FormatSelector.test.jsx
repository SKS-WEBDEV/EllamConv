import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import FormatSelector from './FormatSelector.jsx';

describe('FormatSelector', () => {
  it('renders format options for image files', () => {
    const file = { name: 'photo.png', type: 'image/png' };
    const onSelect = vi.fn();
    render(<FormatSelector file={file} onFormatSelect={onSelect} />);
    expect(document.querySelector('input[value="png"]')).toBeInTheDocument();
    expect(document.querySelector('input[value="jpeg"]')).toBeInTheDocument();
    expect(document.querySelector('input[value="webp"]')).toBeInTheDocument();
    expect(document.querySelector('input[value="pdf"]')).toBeInTheDocument();
  });

  it('renders format options for media files', () => {
    const file = { name: 'song.mp3', type: 'audio/mpeg' };
    const onSelect = vi.fn();
    render(<FormatSelector file={file} onFormatSelect={onSelect} />);
    expect(document.querySelector('input[value="mp3"]')).toBeInTheDocument();
    expect(document.querySelector('input[value="mp4"]')).toBeInTheDocument();
    expect(document.querySelector('input[value="wav"]')).toBeInTheDocument();
  });

  it('renders format options for data files', () => {
    const file = { name: 'data.csv', type: 'text/csv' };
    const onSelect = vi.fn();
    render(<FormatSelector file={file} onFormatSelect={onSelect} />);
    expect(document.querySelector('input[value="json"]')).toBeInTheDocument();
    expect(document.querySelector('input[value="csv"]')).toBeInTheDocument();
    expect(document.querySelector('input[value="xlsx"]')).toBeInTheDocument();
  });

  it('calls onFormatSelect when an option is selected', () => {
    const onSelect = vi.fn();
    const file = { name: 'photo.png', type: 'image/png' };
    render(<FormatSelector file={file} onFormatSelect={onSelect} />);
    const webpRadio = document.querySelector('input[value="webp"]');
    fireEvent.click(webpRadio);
    expect(onSelect).toHaveBeenCalledWith('webp');
  });

  it('shows default format as selected', () => {
    const file = { name: 'photo.png', type: 'image/png' };
    render(<FormatSelector file={file} onFormatSelect={vi.fn()} />);
    expect(screen.getByLabelText(/png/i)).toBeChecked();
  });
});
