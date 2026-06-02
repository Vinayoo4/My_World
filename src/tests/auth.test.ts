import { describe, it, expect, vi } from 'vitest';
import { hashPassword, comparePassword } from '../core/auth';

describe('Authentication', () => {
  it('hashes and compares passwords correctly', async () => {
    const password = 'mysecretpassword';
    const hash = await hashPassword(password);
    expect(hash).not.toBe(password);

    const isValid = await comparePassword(password, hash);
    expect(isValid).toBe(true);

    const isInvalid = await comparePassword('wrongpassword', hash);
    expect(isInvalid).toBe(false);
  });
});
