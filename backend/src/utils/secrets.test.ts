import { afterEach, describe, expect, it } from 'vitest';
import { getConfiguredJwtSecret } from './secrets';

describe('JWT secret configuration', () => {
  afterEach(() => {
    delete process.env.JWT_SECRET;
  });

  it('rejects missing, short, and placeholder values', () => {
    delete process.env.JWT_SECRET;
    expect(getConfiguredJwtSecret()).toBeNull();
    process.env.JWT_SECRET = 'short';
    expect(getConfiguredJwtSecret()).toBeNull();
    process.env.JWT_SECRET = 'your_jwt_secret_here_which_is_long_but_still_a_placeholder';
    expect(getConfiguredJwtSecret()).toBeNull();
  });

  it('accepts a sufficiently long configured secret', () => {
    process.env.JWT_SECRET = 'a'.repeat(48);
    expect(getConfiguredJwtSecret()).toBe('a'.repeat(48));
  });
});
