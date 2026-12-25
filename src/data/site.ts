import s from './settings.json';
export const settings = s;
export const categories: Record<string, [string, string]> = {
  'technology-guides': ['Technology Guides', 'Security, privacy, cloud and hosting explained.'],
  'buying-guides': ['Buying Guides', 'What to check before you buy.'],
  'software-comparisons': ['Software Comparisons', 'Popular tools side by side.'],
  'seo-digital-marketing': ['SEO & Digital Marketing', 'Practical guides to being found online.'],
  'ai-tools': ['AI Tools', 'How to choose AI tools.'] };
export const abs = (p: string) => new URL(p, s.siteUrl).href;
