import { useEffect } from 'react';
import { useSEO, generateLocalBusinessSchema, generatePersonSchema, addStructuredData } from '../utils/seo';
import type { SEOData } from '../utils/seo';

interface SEOProps {
  seoData: Partial<SEOData>;
  includeStructuredData?: boolean;
}

/**
 * SEO Component - Handles meta tags, Open Graph, and structured data
 * Place this component at the top of each page component
 * 
 * @example
 * <SEO 
 *   seoData={{
 *     title: 'About Us',
 *     description: 'Learn about 4Loines Real Estate Services',
 *     keywords: 'real estate, appraiser'
 *   }}
 *   includeStructuredData={true}
 * />
 */
const SEO = ({ seoData, includeStructuredData = true }: SEOProps) => {
  // Update meta tags and Open Graph
  useSEO(seoData);

  // Add structured data
  useEffect(() => {
    if (includeStructuredData) {
      const localBusinessId = addStructuredData(generateLocalBusinessSchema());
      const personId = addStructuredData(generatePersonSchema());

      // Cleanup on unmount
      return () => {
        const localBusinessScript = document.getElementById(localBusinessId);
        const personScript = document.getElementById(personId);
        if (localBusinessScript) localBusinessScript.remove();
        if (personScript) personScript.remove();
      };
    }
  }, [includeStructuredData]);

  return null; // This component doesn't render anything
};

export default SEO;
