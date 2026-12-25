import { getCollection } from 'astro:content';
import { settings as s, categories, abs } from '../data/site';
const x = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
export const getStaticPaths = () => ['sitemap.xml', 'robots.txt', 'llms.txt', 'rss.xml', 'ads.txt', ...(s.indexNowKey ? [s.indexNowKey + '.txt'] : [])].map((file) => ({ params: { file } }));
export async function GET({ params }: { params: { file: string } }) {
  const all = await getCollection('articles'); const f = params.file; let out = s.indexNowKey;
  if (f === 'sitemap.xml') out = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/', ...Object.keys(categories).map((c) => `/category/${c}/`), '/about/', '/contact/', '/privacy/', '/disclosure/', '/terms/', '/cookies/', '/editorial-policy/', ...all.map((a) => `/${a.id}/`)].map((p) => `<url><loc>${abs(p)}</loc></url>`).join('')}</urlset>`;
  if (f === 'rss.xml') out = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${s.siteName}</title><link>${abs('/')}</link><description>Technology guides</description>${all.map((a) => `<item><title>${x(a.data.title)}</title><link>${abs(`/${a.id}/`)}</link><description>${x(a.data.description)}</description></item>`).join('')}</channel></rss>`;
  if (f === 'robots.txt') out = `User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${abs('/sitemap.xml')}\n`;
  if (f === 'llms.txt') out = `# ${s.siteName}\n\n${all.map((a) => `- [${a.data.title}](${abs(`/${a.id}/`)}): ${a.data.description}`).join('\n')}\n`;
  if (f === 'ads.txt') out = s.adsenseClient ? `google.com, ${s.adsenseClient.replace('ca-', '')}, DIRECT, f08c47fec0942fa0\n` : '';
  return new Response(out);
}
