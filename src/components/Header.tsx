import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/buy-sell', label: 'Buy & Sell' },
    { path: '/appraisals', label: 'Appraisals' },
    { path: '/about', label: 'About' },
    { path: '/areas', label: 'Areas' },
    { path: '/testimonials', label: 'Testimonials' },
    { path: '/resources', label: 'Resources' },
    { path: '/contact', label: 'Contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-sand/95 backdrop-blur-md shadow-soft py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/images/4loines-logo.png"
                alt="4Loines Real Estate Logo"
                className="h-10 sm:h-12 w-auto"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative font-sans text-sm font-medium transition-colors duration-300 ${
                    isActive(link.path)
                      ? 'text-primary'
                      : 'text-ink hover:text-primary'
                  }`}
                >
                  {link.label}
                  {isActive(link.path) && (
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gold rounded-full" />
                  )}
                </Link>
              ))}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-4">
              <a
                href="tel:757.751.5571"
                className="hidden md:flex items-center gap-2 text-sm font-medium text-ink hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>757.751.5571</span>
              </a>
              
              <Link
                to="/contact"
                className="hidden sm:inline-flex btn-gold text-xs"
              >
                Request an Appraisal
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-ink hover:text-primary transition-colors"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          isMobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 h-full w-[280px] bg-sand shadow-card transition-transform duration-500 ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="pt-24 px-6">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`font-sans text-lg font-medium py-2 border-b border-ink/10 transition-colors ${
                    isActive(link.path)
                      ? 'text-primary'
                      : 'text-ink hover:text-primary'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            
            <div className="mt-8 pt-8 border-t border-ink/10">
              <a
                href="tel:757.751.5571"
                className="flex items-center gap-3 text-ink hover:text-primary transition-colors mb-4"
              >
                <Phone className="w-5 h-5" />
                <span className="font-medium">757.751.5571</span>
              </a>
              <Link to="/contact" className="btn-primary w-full justify-center">
                Request an Appraisal
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
