import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DOMAIN = 'https://sajidos-portfolio.paperino.site';
const TODAY = new Date().toISOString().split('T')[0];

const routes = [
  {
    path: '/',
    priority: '1.0',
    changefreq: 'weekly',
    image: `${DOMAIN}/potraitnew.PNG`,
    imageTitle: 'Mohamed Sajid - Full Stack Web Developer & Content Creator | SAJID OS',
  },
  {
    path: '/about',
    priority: '0.9',
    changefreq: 'monthly',
    image: `${DOMAIN}/potrait2.png`,
    imageTitle: 'About Mohamed Sajid - Full Stack Developer & Creative Technologist',
  },
  {
    path: '/skills',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/projects',
    priority: '0.95',
    changefreq: 'weekly',
    image: `${DOMAIN}/paperino.png`,
    imageTitle: 'Featured Projects by Mohamed Sajid - Paperino, Parallel Connect and More',
  },
  {
    path: '/certifications',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/photography',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/content-creator',
    priority: '0.85',
    changefreq: 'weekly',
  },
  {
    path: '/contact',
    priority: '0.75',
    changefreq: 'monthly',
  },
];

// Generate sitemap.xml with image extensions
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${routes
  .map((r) => {
    const imageBlock = r.image
      ? `
    <image:image>
      <image:loc>${r.image}</image:loc>
      <image:title>${r.imageTitle}</image:title>
    </image:image>`
      : '';
    return `  <url>
    <loc>${DOMAIN}${r.path}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>${imageBlock}
  </url>`;
  })
  .join('\n')}
</urlset>`;

// Generate robots.txt
const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${DOMAIN}/sitemap.xml`;

const publicDir = path.resolve(__dirname, '../public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');

console.log('✅ Generated sitemap.xml and robots.txt in public/ directory for domain:', DOMAIN);
