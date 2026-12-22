import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { coreServices } from '../data/servicesData';
import { sampleProjects } from '../data/projectsData';

const SITE_URL = 'https://prayagraj-e-marketing.vercel.app';

const STATIC_ROUTE_SEO = {
  '/': {
    title:
      'Prayagraj E-Marketing | Digital Marketing, Reels Editing, Meta Ads & Web Development Agency',
    description:
      'Prayagraj E-Marketing helps businesses grow online with Instagram Reels & video editing, Meta Ads, UGC video creation, social media management, graphic design, and custom website development.',
    canonicalPath: '/',
  },
  '/services': {
    title: 'Our Digital Marketing Services | Prayagraj E-Marketing',
    description:
      'Explore 10 digital growth services from Prayagraj E-Marketing: Meta Ads, Social Media Management, UGC Video Creation, Graphic Design, Video Editing, AI Reels, and Web Development.',
    canonicalPath: '/services',
  },
  '/portfolio': {
    title: 'Creative Portfolio & Agency Work | Prayagraj E-Marketing',
    description:
      'Browse creative work across Instagram Reels, Meta Ads creatives, branding identity designs, social media campaigns, and website builds by Prayagraj E-Marketing.',
    canonicalPath: '/portfolio',
  },
  '/pricing': {
    title: 'Digital Marketing Packages & Custom Quotes | Prayagraj E-Marketing',
    description:
      'Request tailored packages for Reels editing, social media management, digital advertising, and business website development from Prayagraj E-Marketing.',
    canonicalPath: '/pricing',
  },
  '/about': {
    title: 'About Prayagraj E-Marketing | Digital Marketing Agency',
    description:
      'Learn how Prayagraj E-Marketing helps local businesses, startups, restaurants, coaching institutes, and brands build a stronger online presence.',
    canonicalPath: '/about',
  },
  '/blog': {
    title: 'Marketing Campaigns & Digital Insights | Prayagraj E-Marketing',
    description:
      'View campaign posters, working process visuals, and digital marketing insights created by Prayagraj E-Marketing.',
    canonicalPath: '/blog',
  },
  '/contact': {
    title: 'Contact & Free Consultation | Prayagraj E-Marketing',
    description:
      'Get in touch with Prayagraj E-Marketing for a free consultation or custom quotation on Reels editing, Meta Ads, branding, and website development.',
    canonicalPath: '/contact',
  },
};

function resolveRouteSeo(pathname) {
  const normalizedPath =
    pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

  if (STATIC_ROUTE_SEO[normalizedPath]) {
    return { ...STATIC_ROUTE_SEO[normalizedPath], robots: 'index, follow' };
  }

  if (normalizedPath.startsWith('/services/')) {
    const slug = normalizedPath.slice('/services/'.length);
    const service = coreServices.find((item) => item.slug === slug);
    if (service) {
      return {
        title: `${service.title} Services | Prayagraj E-Marketing`,
        description: `${service.shortDescription} Explore deliverables and request a consultation with Prayagraj E-Marketing.`,
        canonicalPath: `/services/${service.slug}`,
        robots: 'index, follow',
      };
    }
  }

  if (
    normalizedPath.startsWith('/portfolio/') ||
    normalizedPath.startsWith('/case-studies/')
  ) {
    const slug = normalizedPath.split('/')[2];
    const project = sampleProjects.find((item) => item.slug === slug);
    if (project) {
      return {
        title: `${project.title} | Portfolio | Prayagraj E-Marketing`,
        description: `${project.shortDescription} — Sample creative work by Prayagraj E-Marketing.`,
        canonicalPath: `/portfolio/${project.slug}`,
        robots: 'index, follow',
      };
    }
  }

  return {
    title: 'Page Not Found | Prayagraj E-Marketing',
    description: 'The requested page could not be found on Prayagraj E-Marketing.',
    canonicalPath: normalizedPath || '/',
    robots: 'noindex, nofollow',
  };
}

function setMetaTag(attribute, key, content) {
  let element = document.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function setCanonicalLink(url) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

/**
 * Updates document title, canonical URL, and social meta tags on every client route change.
 */
function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = resolveRouteSeo(pathname);
    const fullUrl = `${SITE_URL}${seo.canonicalPath}`;

    document.title = seo.title;
    setMetaTag('name', 'description', seo.description);
    setMetaTag('name', 'robots', seo.robots);
    setMetaTag('property', 'og:title', seo.title);
    setMetaTag('property', 'og:description', seo.description);
    setMetaTag('property', 'og:url', fullUrl);
    setMetaTag('name', 'twitter:title', seo.title);
    setMetaTag('name', 'twitter:description', seo.description);
    setCanonicalLink(fullUrl);
  }, [pathname]);

  return null;
}

export default SeoManager;
