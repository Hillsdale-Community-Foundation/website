import { generateMetadata, generateStaticParams } from '../page';

describe('post page', () => {
  it('generates a static param for every post', async () => {
    const params = await generateStaticParams();
    expect(params.length).toBeGreaterThan(0);
    expect(params.map((p) => p.slug)).toContain('hello-world');
  });

  it('resolves async route params when building metadata', async () => {
    const metadata = await generateMetadata({ params: Promise.resolve({ slug: 'hello-world' }) });
    expect(metadata.openGraph?.title).toContain('|');
  });
});
