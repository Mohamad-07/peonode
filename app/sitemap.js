import { blogData } from '@/content/blogs';
import { SITE_URL } from '@/lib/seo';
import { modifiedDate, toIso } from '@/lib/blog-dates';

export default function sitemap() {
  // Google accepts date-only lastmod values. Keep service and core-page entries
  // synchronized with each deployment and preserve accurate blog timestamps.
  const currentDate = new Date().toISOString().slice(0, 10);

  const staticRoutes = [
    { path: '/', changeFrequency: 'weekly', priority: 1.0 },
    { path: '/about', changeFrequency: 'yearly', priority: 0.8 },
    { path: '/services', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/services/ai-automation', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/services/performance-marketing', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/services/ai-seo', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/services/revenue-optimization', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/services/cyber-incident-recovery', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/services/conversion-ecommerce-growth', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/services/community-reddit-growth', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/services/micro-influencer-creator-seeding', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/services/ai-video-ad-creative', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/services/website-security-hardening', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/portfolio', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/hosting', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/domain', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/courses', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/blogs', changeFrequency: 'daily', priority: 0.9 },
    { path: '/free-tools', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/contact', changeFrequency: 'yearly', priority: 0.6 },
    { path: '/privacy', changeFrequency: 'yearly', priority: 0.3 },
    { path: '/terms', changeFrequency: 'yearly', priority: 0.3 },
    { path: '/disclaimer', changeFrequency: 'yearly', priority: 0.3 },
  ].map((route) => ({
    ...route,
    lastModified: currentDate,
  }));

  const toolRoutes = [
    { path: '/free-tools/ipchecker', changeFrequency: 'weekly', priority: 0.95 },
    { path: '/free-tools/iplookup', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/free-tools/whois-lookup', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/free-tools/domain-age-checker', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/free-tools/dns-propagation', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/free-tools/image-compressor', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/free-tools/hosting-recommender', changeFrequency: 'weekly', priority: 0.85 },
    { path: '/free-tools/proxy-detector', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/free-tools/privacy-audit', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/free-tools/user-agent-inspector', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/free-tools/ai-image-detector', changeFrequency: 'weekly', priority: 0.9 },
  ].map((route) => ({
    ...route,
    lastModified: currentDate,
  }));

  const seen = new Set();
  const englishBlogRoutes = blogData
    .filter((blog) => blog && blog.slug)
    .filter((blog) => {
      const key = `/blogs/${blog.slug}`.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .map((blog) => ({
      path: `/blogs/${blog.slug}`,
      lastModified: (toIso(modifiedDate(blog)) || currentDate).slice(0, 10),
      changeFrequency: 'monthly',
      priority: 0.7,
    }));

  const allRoutes = [...staticRoutes, ...toolRoutes, ...englishBlogRoutes];

  return allRoutes.map(({ path, ...route }) => ({
    url: `${SITE_URL}${path}`,
    ...route,
  }));
}
