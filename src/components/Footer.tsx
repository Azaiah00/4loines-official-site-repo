import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { path: '/buy-sell', label: 'Buy & Sell' },
    { path: '/appraisals', label: 'Appraisals' },
    { path: '/about', label: 'About' },
    { path: '/areas', label: 'Service Areas' },
    { path: '/testimonials', label: 'Testimonials' },
    { path: '/resources', label: 'Resources' },
    { path: '/contact', label: 'Contact' },
  ];

  const serviceAreas = [
    'Williamsburg & Historic Triangle',
    'Outer Banks (OBX)',
    'Hampton Roads',
    'Northeast North Carolina',
  ];

  return (
    <footer className="bg-ink text-cream">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <img
                src="/images/4loines-logo.png"
                alt="4Loines Real Estate logo"
                className="h-12 sm:h-16 w-auto"
              />
            </Link>
            <p className="text-cream/70 text-sm leading-relaxed mb-6">
              Boutique real estate services paired with certified appraisal 
              expertise. Serving Southeast Virginia and Northeast North Carolina 
              with clarity and care.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-gold transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-gold transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-cream/70 hover:text-gold transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6">Service Areas</h4>
            <ul className="space-y-3">
              {serviceAreas.map((area) => (
                <li key={area} className="text-cream/70 text-sm flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-gold" />
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6">Contact</h4>
            <div className="space-y-4">
              <a
                href="tel:757.751.5571"
                className="flex items-center gap-3 text-cream/70 hover:text-gold transition-colors"
              >
                <Phone className="w-5 h-5 text-gold" />
                <span className="text-sm">757.751.5571</span>
              </a>
              <a
                href="mailto:4LoinesREServices@gmail.com"
                className="flex items-center gap-3 text-cream/70 hover:text-gold transition-colors"
              >
                <Mail className="w-5 h-5 text-gold" />
                <span className="text-sm">4LoinesREServices@gmail.com</span>
              </a>
              <div className="flex items-start gap-3 text-cream/70">
                <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                <span className="text-sm">
                  Serving SE Virginia & NE North Carolina
                </span>
              </div>
            </div>
            
            <div className="mt-8">
              <Link to="/contact" className="btn-gold text-xs">
                Schedule a Consultation
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-cream/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-cream/50 text-xs text-center md:text-left">
              &copy; {currentYear} 4Loines Real Estate Services. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                to="/resources"
                className="text-cream/50 hover:text-cream text-xs transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/resources"
                className="text-cream/50 hover:text-cream text-xs transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
