import { describe, expect, it } from 'vitest';
import { safeHttpsUrl } from './safeUrl';

describe('safeHttpsUrl', () => {
  it('accepts valid HTTPS URLs', () => expect(safeHttpsUrl('https://example.com/photo.jpg')).toBe('https://example.com/photo.jpg'));
  it('rejects unsafe schemes and credentials', () => {
    for (const url of ['javascript:alert(1)', 'data:text/html,x', 'http://example.com', '//example.com', 'https://user:pass@example.com']) expect(safeHttpsUrl(url)).toBeNull();
  });
});
