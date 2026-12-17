import { getBirds } from '@/lib/database';
import { SITE_CONFIG } from '@/config/site';

export default async function sitemap() {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, '');
  const now = new Date();

  const staticRoutes = [
    '',
    '/birds',
    '/sri-lanka',
    '/families',
    '/habitats',
    '/gallery',
    '/games/bird-flight',
    '/about',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : route === '/sri-lanka' || route === '/birds' ? 0.9 : 0.75,
  }));

  const birds = await getBirds();
  const birdRoutes = birds.map((bird) => ({
    url: `${baseUrl}/bird/${bird.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  return [...staticRoutes, ...birdRoutes];
}
