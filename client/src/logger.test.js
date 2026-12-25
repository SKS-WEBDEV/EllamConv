import { describe, it, expect, beforeEach } from 'vitest';
import { createLogger } from './logger.js';

describe('logger', () => {
  let logger;

  beforeEach(() => {
    logger = createLogger();
  });

  it('creates a logger with no initial logs', () => {
    expect(logger.getLogs()).toEqual([]);
  });

  it('logs info messages', () => {
    logger.info('File added', { file: 'test.png', action: 'add' });
    const logs = logger.getLogs();
    expect(logs).toHaveLength(1);
    expect(logs[0].level).toBe('info');
    expect(logs[0].message).toBe('File added');
    expect(logs[0].details.file).toBe('test.png');
    expect(logs[0].details.action).toBe('add');
    expect(logs[0].timestamp).toBeDefined();
  });

  it('logs warning messages', () => {
    logger.warn('Large file detected', { file: 'video.mp4', size: 50000000 });
    const logs = logger.getLogs();
    expect(logs[0].level).toBe('warn');
    expect(logs[0].message).toBe('Large file detected');
    expect(logs[0].details.file).toBe('video.mp4');
  });

  it('logs error messages', () => {
    logger.error('Conversion failed', { file: 'photo.jpg', error: 'Unsupported format' });
    const logs = logger.getLogs();
    expect(logs[0].level).toBe('error');
    expect(logs[0].message).toBe('Conversion failed');
    expect(logs[0].details.error).toBe('Unsupported format');
  });

  it('filters logs by level', () => {
    logger.info('Info message');
    logger.warn('Warning message');
    logger.error('Error message');

    expect(logger.getLogs('info').length).toBe(1);
    expect(logger.getLogs('warn').length).toBe(1);
    expect(logger.getLogs('error').length).toBe(1);
    expect(logger.getLogs().length).toBe(3);
  });

  it('clears all logs', () => {
    logger.info('Test');
    logger.clear();
    expect(logger.getLogs()).toEqual([]);
  });

  it('includes timestamp in ISO format', () => {
    logger.info('Test');
    const logs = logger.getLogs();
    expect(logs[0].timestamp).toMatch(/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/);
  });

  it('defaults details to empty object', () => {
    logger.info('No details');
    const logs = logger.getLogs();
    expect(logs[0].details).toEqual({});
  });
});
