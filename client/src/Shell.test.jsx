import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import Shell from './ez/Shell.jsx';

describe('Shell', () => {
  it('renders children within shell container', () => {
    render(<Shell>Hello World</Shell>);
    expect(screen.getByText('Hello World')).toBeInTheDocument();
  });

  it('applies dark navy text color', () => {
    render(<Shell>content</Shell>);
    expect(screen.getByText('content')).toHaveClass('text-foreground');
  });
});
