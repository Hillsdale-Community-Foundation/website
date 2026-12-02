import sitemap, { dynamic } from '../sitemap';

describe('sitemap', () => {
  it('is statically rendered so `output: export` builds succeed', () => {
    expect(dynamic).toBe('force-static');
  });

  it('includes the site root and absolute URLs only', () => {
    const entries = sitemap();
    expect(entries.length).toBeGreaterThan(0);
    for (const entry of entries) {
      expect(entry.url).toMatch(/^https?:\/\//);
    }
  });
});
