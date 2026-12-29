import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import App from './App.jsx';

describe('App', () => {
  it('renders the header and footer', () => {
    render(<App />);
    expect(screen.getByText('Files stay on this device')).toBeInTheDocument();
    expect(screen.getByText(/never uploaded/)).toBeInTheDocument();
  });

  it('renders the upload area with multiple selection', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Convert a whole batch');
    expect(screen.getByText('Drop files here')).toBeInTheDocument();
    expect(document.getElementById('file-input')).toHaveAttribute('multiple');
  });

  it('has no sign-up or pricing elements', () => {
    render(<App />);
    expect(screen.queryByText(/sign in|sign up|pricing|get started/i)).toBeNull();
  });

  it('queues files and offers to apply settings to all of them', () => {
    render(<App />);
    const files = [new File(['a'], 'a.png'), new File(['b'], 'b.png'), new File(['c'], 'c.exe')];
    fireEvent.change(document.getElementById('file-input'), { target: { files } });
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('3 files');
    expect(screen.getByRole('alert')).toHaveTextContent('.exe files are not supported');
    fireEvent.click(screen.getByRole('button', { name: 'Settings for a.png' }));
    expect(screen.getByText('Apply to all 2 files')).toBeInTheDocument();
  });
});
