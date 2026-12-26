import type { MetadataRoute } from 'next';
import { site } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/work', '/projects', '/resume'].map((path) => ({ url: `${site.url}${path}` }));
}
