import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import App from './App.jsx';

describe('App', () => {
  beforeEach(() => {
    document.cookie = '__ezconv_verified=1; Path=/';
  });

  it('renders the app header', () => {
    render(<App />);
    expect(screen.getAllByText('EllamConv')).toHaveLength(2);
  });

  it('renders the hero section', () => {
    render(<App />);
    expect(screen.getByText('Your files. Your device.')).toBeInTheDocument();
    expect(screen.getByText('Your control.')).toBeInTheDocument();
  });

  it('renders the upload area', () => {
    render(<App />);
    expect(screen.getByText(/Drop files here/)).toBeInTheDocument();
    expect(screen.getByText(/or browse/)).toBeInTheDocument();
  });

  it('renders conversion category cards', () => {
    render(<App />);
    expect(screen.getByText('Documents')).toBeInTheDocument();
    expect(screen.getByText('Images')).toBeInTheDocument();
    expect(screen.getByText('Audio & Video')).toBeInTheDocument();
  });

  it('renders the privacy banner', () => {
    render(<App />);
    expect(screen.getByText('Privacy-first processing')).toBeInTheDocument();
  });
});
