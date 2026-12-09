const SITE_URL = 'https://translate.io.vn';

const HIGH_PRIORITY_PATHS = new Set([
  '/features',
  '/guide',
  '/translate-srt',
  '/translate-vtt',
  '/translate-ass',
  '/bilingual-subtitles',
  '/vi/features',
  '/vi/guide',
  '/vi/translate-srt',
  '/vi/translate-vtt',
  '/vi/translate-ass',
  '/vi/bilingual-subtitles',
]);

function buildAlternateRefs(path) {
  const enPath =
    path === '/vi'
      ? '/'
      : path.startsWith('/vi/')
        ? path.slice(3)
        : path;
  const viPath = enPath === '/' ? '/vi' : `/vi${enPath}`;

  return [
    { href: `${SITE_URL}${enPath}`, hreflang: 'en', hrefIsAbsolute: true },
    { href: `${SITE_URL}${viPath}`, hreflang: 'vi', hrefIsAbsolute: true },
    { href: `${SITE_URL}${enPath}`, hreflang: 'x-default', hrefIsAbsolute: true },
  ];
}

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: SITE_URL,
  generateRobotsTxt: true,
  sitemapSize: 7000,
  changefreq: 'weekly',
  priority: 0.7,
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/*', '/_next/*', '/admin/*']
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
      }
    ],
  },
  exclude: ['/404', '/500', '/api/*', '/admin/*'],
  transform: async (config, path) => {
    let priority = config.priority;

    if (path === '/' || path === '/vi') {
      priority = 1.0;
    } else if (HIGH_PRIORITY_PATHS.has(path)) {
      priority = 0.9;
    }

    return {
      loc: path,
      changefreq: config.changefreq,
      priority,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
      alternateRefs: buildAlternateRefs(path),
    };
  },
};
