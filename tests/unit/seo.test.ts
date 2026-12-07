import { describe, expect, it } from 'vitest';
import { canonicalPath } from '../../src/lib/seo';

describe('canonicalPath', () => {
  it.each([
    ['/apps/forge-5x5/delete-account.html', '/apps/forge-5x5/delete-account'],
    ['/apps/sadhana/privacy/', '/apps/sadhana/privacy'],
    ['/about.html', '/about'],
    ['/index.html', '/'],
    ['/journal/', '/journal'],
    ['/rss.xml', '/rss.xml'],
    ['/', '/'],
  ])('normalizes %s to %s', (input, output) => expect(canonicalPath(input)).toBe(output));
});
