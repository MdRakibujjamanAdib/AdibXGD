export interface RouteMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  ogImage: string;
  ogType: string;
  robots: string;
}

const BASE_URL = 'https://adii.be';
const DEFAULT_OG_IMAGE = `${BASE_URL}/MdRakibujamanAdib.jpg`;
const PERSON_ID = `${BASE_URL}/#person`;
const WEBSITE_ID = `${BASE_URL}/#website`;

const STATIC_ROUTE_METADATA: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Md Rakibujjaman Adib | Web Developer & Graphic Designer',
    description:
      'Portfolio of Md Rakibujjaman Adib — Creative Technologist, AI Architect, Game Developer, and Brand Designer.',
  },
  '/about': {
    title: 'About | Md Rakibujjaman Adib',
    description:
      'Learn about Md Rakibujjaman Adib, Creative Technologist, Erasmus+ Game Developer at 038GAMES (Windesheim UAS), and former Garena Free Fire specialist.',
  },
  '/experience': {
    title: 'Work Experience | Md Rakibujjaman Adib',
    description:
      'Career timeline of Md Rakibujjaman Adib across 038GAMES (Windesheim UAS), freelance graphic design, and Garena Free Fire (Anti-Hack Associate & Social Media Manager).',
  },
  '/education': {
    title: 'Education & Training | Md Rakibujjaman Adib',
    description:
      'Academic background of Md Rakibujjaman Adib — BSc in Multimedia & Creative Technology at Daffodil International University (CGPA 3.77) and Erasmus+ Game Studio at Windesheim UAS.',
  },
  '/cv': {
    title: 'CV | Md Rakibujjaman Adib',
    description:
      'Printable Curriculum Vitae of Md Rakibujjaman Adib — Erasmus+ Game Developer, Creative Technologist, and Designer.',
  },
  '/projects': {
    title: 'Projects | Md Rakibujjaman Adib',
    description:
      'Selected projects by Md Rakibujjaman Adib spanning AI architectures, web development, 3D CGI, and brand identity.',
  },
  '/services': {
    title: 'Services | Md Rakibujjaman Adib',
    description:
      'Creative technology, AI architecture, web development, game development, and visual brand identity services.',
  },
  '/blogs': {
    title: 'Blogs | Md Rakibujjaman Adib',
    description:
      'Insights and articles by Md Rakibujjaman Adib on AI architecture, serious games, web engineering, and design.',
  },
  '/achievements': {
    title: 'Achievements | Md Rakibujjaman Adib',
    description:
      'Awards, milestones, and academic and professional achievements of Md Rakibujjaman Adib.',
  },
  '/contact': {
    title: 'Contact | Md Rakibujjaman Adib',
    description:
      'Get in touch with Md Rakibujjaman Adib for collaborations, AI architecture, web, and design projects.',
  },
  '/terms': {
    title: 'Terms of Service | Md Rakibujjaman Adib',
    description: 'Terms of Service for ADII.BE, the portfolio of Md Rakibujjaman Adib.',
  },
  '/privacy': {
    title: 'Privacy Policy | Md Rakibujjaman Adib',
    description: 'Privacy Policy for ADII.BE, the portfolio of Md Rakibujjaman Adib.',
  },
};

function normalizeRoutePath(routePath: string): string {
  const trimmed = (routePath || '/').split('?')[0].split('#')[0].trim();
  if (!trimmed || trimmed === '/') {
    return '/';
  }
  const withLeadingSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeadingSlash.replace(/\/+$/, '') || '/';
}

function formatSlugTitle(slug: string): string {
  return slug
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export function getRouteMetadata(routePath: string): RouteMetadata {
  const normalized = normalizeRoutePath(routePath);

  if (normalized === '/404') {
    return {
      title: 'Page Not Found | Md Rakibujjaman Adib',
      description: 'The requested page could not be found on ADII.BE.',
      canonicalUrl: BASE_URL,
      ogImage: DEFAULT_OG_IMAGE,
      ogType: 'website',
      robots: 'noindex, follow',
    };
  }

  const canonicalUrl = normalized === '/' ? BASE_URL : `${BASE_URL}${normalized}`;
  const staticEntry = STATIC_ROUTE_METADATA[normalized];

  if (staticEntry) {
    return {
      title: staticEntry.title,
      description: staticEntry.description,
      canonicalUrl,
      ogImage: DEFAULT_OG_IMAGE,
      ogType: 'website',
      robots: 'index, follow',
    };
  }

  if (normalized.startsWith('/blogs/')) {
    const slug = normalized.slice('/blogs/'.length);
    const label = formatSlugTitle(slug) || 'Article';
    return {
      title: `${label} | Md Rakibujjaman Adib`,
      description: `Article by Md Rakibujjaman Adib: ${label}.`,
      canonicalUrl,
      ogImage: DEFAULT_OG_IMAGE,
      ogType: 'article',
      robots: 'index, follow',
    };
  }

  if (normalized.startsWith('/projects/')) {
    const slug = normalized.slice('/projects/'.length);
    const label = formatSlugTitle(slug) || 'Project';
    return {
      title: `${label} | Md Rakibujjaman Adib`,
      description: `Project showcase by Md Rakibujjaman Adib: ${label}.`,
      canonicalUrl,
      ogImage: DEFAULT_OG_IMAGE,
      ogType: 'website',
      robots: 'index, follow',
    };
  }

  const fallbackLabel = formatSlugTitle(normalized.slice(1)) || 'Portfolio';
  return {
    title: `${fallbackLabel} | Md Rakibujjaman Adib`,
    description:
      'Portfolio of Md Rakibujjaman Adib — Creative Technologist, AI Architect, Game Developer, and Brand Designer.',
    canonicalUrl,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    robots: 'index, follow',
  };
}

export function getRouteJsonLd(routePath: string): object {
  const normalized = normalizeRoutePath(routePath);
  const metadata = getRouteMetadata(normalized);
  const pageUrl = normalized === '/' ? BASE_URL : `${BASE_URL}${normalized}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: 'Md Rakibujjaman Adib',
        alternateName: ['Adib', 'Rakibujjaman Adib'],
        url: BASE_URL,
        image: DEFAULT_OG_IMAGE,
        jobTitle: [
          'Creative Technologist',
          'Erasmus+ Game Developer',
          'Web Developer',
          'Graphic Designer',
          'AI Architect',
        ],
        email: 'mail@adii.be',
        worksFor: {
          '@type': 'Organization',
          name: '038GAMES, Windesheim UAS',
          url: 'https://038games.nl/',
        },
        alumniOf: [
          {
            '@type': 'EducationalOrganization',
            name: 'Windesheim University of Applied Sciences',
            url: 'https://www.windesheim.nl/',
          },
          {
            '@type': 'EducationalOrganization',
            name: 'Daffodil International University',
            url: 'https://daffodilvarsity.edu.bd/',
          },
        ],
        knowsAbout: [
          'Unity 3D & VR',
          'Serious Games Development',
          'C#',
          'Web Development',
          'Creative Technology',
          'AI Architecture',
          '3D Visualization',
          'Brand Identity',
        ],
        sameAs: [
          'https://www.linkedin.com/in/md-rakibujjaman-adib/',
          'https://github.com/MdRakibujjamanAdib/',
          'https://www.instagram.com/adibakoyki/',
          'https://www.facebook.com/100004915484562',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: 'Md Rakibujjaman Adib',
        url: BASE_URL,
        publisher: {
          '@id': PERSON_ID,
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: metadata.title,
        description: metadata.description,
        isPartOf: {
          '@id': WEBSITE_ID,
        },
        about: {
          '@id': PERSON_ID,
        },
        inLanguage: 'en-US',
      },
    ],
  };
}
