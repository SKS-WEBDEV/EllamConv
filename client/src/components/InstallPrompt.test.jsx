import { describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import InstallPrompt from './InstallPrompt.jsx';

describe('InstallPrompt', () => {
  it('appears when the browser allows installing, and stays dismissed', () => {
    localStorage.clear();
    const { unmount } = render(<InstallPrompt />);
    expect(screen.queryByText('Install EllamConv')).toBeNull();
    const event = Object.assign(new Event('beforeinstallprompt'), { prompt: vi.fn(), userChoice: Promise.resolve() });
    act(() => {
      window.dispatchEvent(event);
    });
    expect(screen.getByText('Install EllamConv')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Not now'));
    unmount();
    render(<InstallPrompt />);
    expect(screen.queryByText('Install EllamConv')).toBeNull();
    localStorage.clear();
  });
});
