import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import FileInput from './FileInput.jsx';

describe('FileInput', () => {
  it('renders file input', () => {
    render(<FileInput onFiles={vi.fn()} />);
    expect(screen.getByLabelText(/add files/i)).toBeInTheDocument();
  });

  it('calls onFiles with selected files', () => {
    const onFiles = vi.fn();
    render(<FileInput onFiles={onFiles} />);
    const input = screen.getByLabelText(/add files/i);
    const file = new File(['hello'], 'hello.txt', { type: 'text/plain' });
    fireEvent.change(input, { target: { files: [file] } });
    expect(onFiles).toHaveBeenCalledWith([file]);
  });
});
