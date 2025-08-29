import { describe, expect, it } from 'vitest';
import { isLinkValid } from '../app/api/public-upload/route';

describe('public upload helper', () => {
  it('rejects expired token', () => {
    const link = { expires_at: new Date(Date.now() - 1000).toISOString() };
    expect(isLinkValid(link)).toBe(false);
  });

  it('accepts valid token', () => {
    const link = { expires_at: new Date(Date.now() + 1000).toISOString() };
    expect(isLinkValid(link)).toBe(true);
  });
});
