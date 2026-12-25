import React from 'react';
import { Helmet } from 'react-helmet-async';

export const SITE_DOMAIN = 'https://sajidos-portfolio.paperino.site';
const DEFAULT_IMAGE = `${SITE_DOMAIN}/potraitnew.PNG`;

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_DOMAIN}/#person`,
  name: 'Mohamed Sajid',
  givenName: 'Mohamed',
  familyName: 'Sajid',
  alternateName: ['Sajid', 'SAJID OS', 'Mohamed Sajid S'],
  url: SITE_DOMAIN,
  image: {
    '@type': 'ImageObject',
    url: DEFAULT_IMAGE,
    caption: 'Mohamed Sajid - Full Stack Web Developer & Content Creator',
  },
  jobTitle: 'Full Stack Web Developer & Content Creator',
  description:
    'Mohamed Sajid is an Augmented Full Stack Web Developer, UI/UX Designer, Photographer, and Content Creator building modern web applications, AI platforms, and peer-to-peer tools.',
  worksFor: {
    '@type': 'Organization',
    name: 'Paperino & Freelance',
  },
  sameAs: [
    'https://github.com/sajid05-jelly',
    'https://www.linkedin.com/in/mohamed-sajid',
    'https://www.instagram.com/srm_vipers',
  ],
  knowsAbout: [
    'Full Stack Web Development',
    'React.js',
    'Next.js',
    'JavaScript',
    'Tailwind CSS',
    'Three.js',
    'WebRTC',
    'Firebase',
    'Supabase',
    'AI Web Applications',
    'UI/UX Design',
    'Content Creation',
    'Photography',
  ],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_DOMAIN}/#website`,
  name: 'SAJID OS — Mohamed Sajid Portfolio',
  alternateName: ['SAJID OS', 'Sajid Portfolio', 'Mohamed Sajid Portfolio'],
  url: SITE_DOMAIN,
  description:
    'Interactive portfolio operating system of Mohamed Sajid showcasing full-stack projects, technical skills, certifications, photography, and content creation.',
  publisher: {
    '@id': `${SITE_DOMAIN}/#person`,
  },
  inLanguage: 'en-US',
};

const buildBreadcrumbSchema = (path, title) => {
  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: SITE_DOMAIN,
    },
  ];

  if (path && path !== '/') {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: title || path.replace('/', '').replace(/-/g, ' '),
      item: `${SITE_DOMAIN}${path}`,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items,
  };
};

const SEO = ({
  title,
  description,
  keywords,
  path = '/',
  image = DEFAULT_IMAGE,
  type = 'website',
  customSchema = null,
}) => {
  const normalizedPath = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = `${SITE_DOMAIN}${normalizedPath}`;
  const fullTitle = title
    ? `${title} | Mohamed Sajid — SAJID OS`
    : 'Mohamed Sajid | Full Stack Developer, AI Builder & Content Creator — SAJID OS';
  const metaDescription =
    description ||
    'Official portfolio of Mohamed Sajid (SAJID OS). Augmented Full Stack Web Developer, creator of Paperino & Parallel Connect, UI/UX Designer, Photographer, and Content Creator.';
  const metaKeywords =
    keywords ||
    'Mohamed Sajid, Mohamed Sajid Portfolio, Sajid OS, Full Stack Developer, React Developer, Web Developer India, Paperino SRM Hub, Parallel Connect, Content Creator, Photography';
  const imageUrl = image.startsWith('http')
    ? image
    : `${SITE_DOMAIN}${image.startsWith('/') ? '' : '/'}${image}`;

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': path === '/about' ? 'ProfilePage' : 'WebPage',
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: fullTitle,
    description: metaDescription,
    isPartOf: { '@id': `${SITE_DOMAIN}/#website` },
    about: { '@id': `${SITE_DOMAIN}/#person` },
    inLanguage: 'en-US',
  };

  const schemasToRender = [
    personSchema,
    websiteSchema,
    webPageSchema,
    buildBreadcrumbSchema(path, title),
  ];

  if (customSchema) {
    if (Array.isArray(customSchema)) {
      schemasToRender.push(...customSchema);
    } else {
      schemasToRender.push(customSchema);
    }
  }

  return (
    <Helmet>
      {/* Standard Meta Tags */}
      <html lang="en" />
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="keywords" content={metaKeywords} />
      <meta name="author" content="Mohamed Sajid" />
      <meta name="creator" content="Mohamed Sajid" />
      <meta name="publisher" content="Mohamed Sajid" />
      <meta
        name="robots"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />
      <meta
        name="googlebot"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />
      <meta name="application-name" content="SAJID OS" />
      <meta name="apple-mobile-web-app-title" content="SAJID OS" />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph / Facebook / LinkedIn / WhatsApp */}
      <meta property="og:type" content={type} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:site_name" content="SAJID OS — Mohamed Sajid" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:secure_url" content={imageUrl} />
      <meta property="og:image:alt" content={fullTitle} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="twitter:image:alt" content={fullTitle} />

      {/* JSON-LD Structured Data */}
      {schemasToRender.map((schemaObj, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schemaObj)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;
