import { describe, it, expect, vi } from 'vitest';
import { AppError } from '../core/errors/AppError';
import { generateSlug } from '../core/utils/slug';

describe('Core Utilities', () => {
  it('AppError creates proper error instances', () => {
    const err = new AppError('Test Error', 400);
    expect(err.message).toBe('Test Error');
    expect(err.statusCode).toBe(400);
    expect(err.isOperational).toBe(true);
  });

  it('generateSlug creates valid slugs', () => {
    expect(generateSlug('Hello World')).toBe('hello-world');
    expect(generateSlug('  Special@!Chars  ')).toBe('specialchars');
  });
});
