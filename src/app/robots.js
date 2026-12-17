import { SITE_CONFIG } from '@/config/site';

export default function robots() {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, '');
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/api/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
