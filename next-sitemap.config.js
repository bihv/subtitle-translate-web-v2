const HIGH_PRIORITY_PATHS = new Set([
  '/features',
  '/guide',
  '/translate-srt',
  '/translate-vtt',
  '/translate-ass',
  '/bilingual-subtitles',
  '/vi',
  '/vi/features',
  '/vi/guide',
  '/vi/translate-srt',
  '/vi/translate-vtt',
  '/vi/translate-ass',
  '/vi/bilingual-subtitles',
]);

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://translate.io.vn',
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
    // Tùy chỉnh priority dựa trên đường dẫn
    let priority = config.priority;
    
    // Trang chủ có độ ưu tiên cao nhất
    if (path === '/') {
      priority = 1.0;
    } 
    // Trang hướng dẫn và các landing page mục tiêu có độ ưu tiên cao
    else if (HIGH_PRIORITY_PATHS.has(path)) {
      priority = 0.9;
    }
    
    return {
      loc: path,
      changefreq: config.changefreq,
      priority,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
      alternateRefs: config.alternateRefs ?? [],
    };
  },
};
