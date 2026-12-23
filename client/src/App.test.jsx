import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import App from './App.jsx';

const mockWorker = {
  postMessage: vi.fn(),
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
  terminate: vi.fn(),
};

beforeEach(() => {
  vi.stubGlobal('Worker', vi.fn(() => mockWorker));
  vi.clearAllMocks();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('App', () => {
  it('renders the app header', () => {
    render(<App />);
    expect(screen.getByText('EllamConv')).toBeInTheDocument();
  });

  it('starts with an empty queue', () => {
    render(<App />);
    expect(screen.getByText(/no files in queue/i)).toBeInTheDocument();
  });

  it('adds a file to the queue when selected', () => {
    render(<App />);
    const input = screen.getByLabelText(/add files/i);
    const file = new File(['hello'], 'hello.txt', { type: 'text/plain' });
    fireEvent.change(input, { target: { files: [file] } });
    expect(screen.getByText('hello.txt')).toBeInTheDocument();
  });

  it('removes a file from the queue', () => {
    render(<App />);
    const input = screen.getByLabelText(/add files/i);
    const file = new File(['hello'], 'hello.txt', { type: 'text/plain' });
    fireEvent.change(input, { target: { files: [file] } });
    const removeBtn = screen.getByText(/remove/i);
    fireEvent.click(removeBtn);
    expect(screen.queryByText('hello.txt')).not.toBeInTheDocument();
  });

  it('shows conversion status for each file', () => {
    render(<App />);
    const input = screen.getByLabelText(/add files/i);
    const file = new File(['hello'], 'hello.txt', { type: 'text/plain' });
    fireEvent.change(input, { target: { files: [file] } });
    expect(screen.getByText(/queued/i)).toBeInTheDocument();
  });
});
