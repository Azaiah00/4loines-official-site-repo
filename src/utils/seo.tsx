import { useEffect } from 'react';

// SEO metadata interface for type safety
export interface SEOData {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  canonical?: string;
  noindex?: boolean;
}

// Base URL for the site (update when deploying)
const BASE_URL = 'https://4loines.com';

// Default SEO data
const defaultSEO: SEOData = {
  title: '4Loines Real Estate Services | Realtor & Certified Appraiser',
  description: 'Boutique real estate services paired with certified appraisal expertise. Serving Southeast Virginia and Northeast North Carolina with clarity and care.',
  keywords: 'real estate, appraiser, Williamsburg, Outer Banks, OBX, Virginia realtor, North Carolina realtor, home appraisal, real estate agent',
  ogImage: `${BASE_URL}/images/og-default.jpg`,
  ogType: 'website',
};

/**
 * Updates document head with SEO meta tags, Open Graph tags, and structured data
 * This function should be called in a useEffect hook on each page component
 */
export const updateSEO = (seoData: Partial<SEOData> = {}) => {
  // Merge with defaults
  const seo: SEOData = { ...defaultSEO, ...seoData };
  
  // Full title with site name
  const fullTitle = seo.title.includes('4Loines') 
    ? seo.title 
    : `${seo.title} | 4Loines Real Estate`;

  // Update or create meta tags
  const updateMetaTag = (name: string, content: string, attribute: string = 'name') => {
    let element = document.querySelector(`meta[${attribute}="${name}"]`) as HTMLMetaElement;
    if (!element) {
      element = document.createElement('meta');
      element.setAttribute(attribute, name);
      document.head.appendChild(element);
    }
    element.setAttribute('content', content);
  };

  // Update title
  document.title = fullTitle;

  // Basic meta tags
  updateMetaTag('description', seo.description);
  if (seo.keywords) {
    updateMetaTag('keywords', seo.keywords);
  }

  // Open Graph tags
  updateMetaTag('og:title', fullTitle, 'property');
  updateMetaTag('og:description', seo.description, 'property');
  updateMetaTag('og:type', seo.ogType || 'website', 'property');
  updateMetaTag('og:url', seo.canonical || window.location.href, 'property');
  if (seo.ogImage) {
    updateMetaTag('og:image', seo.ogImage, 'property');
  }
  updateMetaTag('og:site_name', '4Loines Real Estate Services', 'property');

  // Twitter Card tags
  updateMetaTag('twitter:card', 'summary_large_image', 'name');
  updateMetaTag('twitter:title', fullTitle, 'name');
  updateMetaTag('twitter:description', seo.description, 'name');
  if (seo.ogImage) {
    updateMetaTag('twitter:image', seo.ogImage, 'name');
  }

  // Canonical URL
  let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', seo.canonical || window.location.href);

  // Robots meta tag
  if (seo.noindex) {
    updateMetaTag('robots', 'noindex, nofollow');
  } else {
    updateMetaTag('robots', 'index, follow');
  }
};

/**
 * Hook to use SEO updates in page components
 * Usage: useSEO({ title: 'Page Title', description: 'Page description' })
 */
export const useSEO = (seoData: Partial<SEOData> = {}) => {
  useEffect(() => {
    updateSEO(seoData);
  }, [seoData.title, seoData.description]);
};

/**
 * Generates JSON-LD structured data for LocalBusiness schema
 */
export const generateLocalBusinessSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: '4Loines Real Estate Services',
    description: 'Boutique real estate services paired with certified appraisal expertise',
    url: BASE_URL,
    telephone: '757-751-5571',
    email: '4LoinesREServices@gmail.com',
    address: {
      '@type': 'PostalAddress',
      addressRegion: 'Virginia & North Carolina',
      addressCountry: 'US',
    },
    areaServed: [
      {
        '@type': 'City',
        name: 'Williamsburg',
        addressRegion: 'VA',
      },
      {
        '@type': 'City',
        name: 'Outer Banks',
        addressRegion: 'NC',
      },
    ],
    serviceType: ['Real Estate Sales', 'Residential Appraisals'],
    priceRange: '$$',
  };
};

/**
 * Generates JSON-LD structured data for Person schema (Stephanie Forloines)
 */
export const generatePersonSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Stephanie Forloines',
    jobTitle: 'Licensed Realtor & Certified Residential Appraiser',
    worksFor: {
      '@type': 'Organization',
      name: '4Loines Real Estate Services',
    },
    email: '4LoinesREServices@gmail.com',
    telephone: '757-751-5571',
    knowsAbout: [
      'Real Estate',
      'Property Appraisal',
      'Historic Homes',
      'Coastal Properties',
    ],
  };
};

/**
 * Adds structured data script to document head
 */
export const addStructuredData = (schema: object) => {
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.text = JSON.stringify(schema);
  script.id = `structured-data-${Date.now()}`;
  document.head.appendChild(script);
  
  return script.id; // Return ID for potential cleanup
};

/**
 * Removes structured data script by ID
 */
export const removeStructuredData = (id: string) => {
  const script = document.getElementById(id);
  if (script) {
    script.remove();
  }
};
