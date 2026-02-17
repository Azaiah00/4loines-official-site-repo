import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, TrendingUp, Shield, FileText, Search, MapPin, HandshakeIcon, ClipboardCheck } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import SEO from '../components/SEO';

const fadeUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const BuySellPage = () => {
  const heroRef = useRef(null);
  const sellersRef = useRef(null);
  const buyersRef = useRef(null);
  const journeyRef = useRef(null);
  const ctaRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true });
  const isSellersInView = useInView(sellersRef, { once: true, margin: '-100px' });
  const isBuyersInView = useInView(buyersRef, { once: true, margin: '-100px' });
  const isJourneyInView = useInView(journeyRef, { once: true, margin: '-100px' });
  const isCtaInView = useInView(ctaRef, { once: true, margin: '-100px' });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const sellerServices = [
    {
      icon: TrendingUp,
      title: 'Appraisal-Backed Pricing',
      description: 'Get a data-driven price recommendation based on current market conditions and comparable sales.',
    },
    {
      icon: Home,
      title: 'Strategic Preparation',
      description: 'Guidance on repairs, staging, and presentation to maximize your home\'s appeal.',
    },
    {
      icon: FileText,
      title: 'Professional Marketing',
      description: 'High-quality photography, compelling listings, and targeted exposure to qualified buyers.',
    },
    {
      icon: Shield,
      title: 'Closing Coordination',
      description: 'Expert navigation of inspections, appraisals, and final paperwork to a successful close.',
    },
  ];

  const buyerServices = [
    {
      icon: Search,
      title: 'True Value Assessment',
      description: 'Understand fair market value before you offer with appraisal-level analysis.',
    },
    {
      icon: MapPin,
      title: 'Neighborhood Insight',
      description: 'Deep knowledge of schools, amenities, market trends, and future development.',
    },
    {
      icon: HandshakeIcon,
      title: 'Offer Strategy',
      description: 'Competitive yet strategic offers that protect your interests and budget.',
    },
    {
      icon: ClipboardCheck,
      title: 'Due Diligence Support',
      description: 'Thorough review of disclosures, inspections, and contract terms.',
    },
  ];

  const journeySteps = [
    { number: '01', title: 'Initial Consultation', description: 'Discuss your goals, timeline, and priorities.' },
    { number: '02', title: 'Market Analysis', description: 'Review comparable sales and current market conditions.' },
    { number: '03', title: 'Preparation', description: 'Price strategically and prepare for listing or search.' },
    { number: '04', title: 'Search/Showcase', description: 'Find your dream home or showcase yours to buyers.' },
    { number: '05', title: 'Offers', description: 'Negotiate terms that protect your interests.' },
    { number: '06', title: 'Contract to Closing', description: 'Navigate inspections, appraisals, and final paperwork.' },
  ];

  return (
    <div className="bg-sand min-h-screen pt-20">
      <SEO
        seoData={{
          title: 'Buy & Sell Real Estate | 4Loines Real Estate Services',
          description: 'Whether you\'re listing your home or searching for your next one, get the clarity and confidence that comes from appraisal-backed guidance.',
          keywords: 'buy home Williamsburg, sell house Virginia, real estate agent Outer Banks, home buying, home selling',
        }}
      />
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative py-20 lg:py-28 overflow-hidden"
      >
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            initial="hidden"
            animate={isHeroInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.p variants={fadeUpVariants} className="text-eyebrow mb-4">
              BUY & SELL
            </motion.p>
            <motion.h1
              variants={fadeUpVariants}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ink leading-tight mb-6"
            >
              Buying or Selling in SE Virginia & NE North Carolina.
            </motion.h1>
            <motion.p
              variants={fadeUpVariants}
              className="text-taupe text-lg max-w-2xl mx-auto mb-10"
            >
              Whether you're listing your home or searching for your next one, 
              get the clarity and confidence that comes from appraisal-backed guidance.
            </motion.p>
            <motion.div variants={fadeUpVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="btn-primary">
                Book a Consultation
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* For Sellers Section */}
      <section ref={sellersRef} className="py-20 lg:py-28 bg-cream/50">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            initial="hidden"
            animate={isSellersInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="max-w-6xl mx-auto"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
              <motion.div variants={fadeUpVariants}>
                <p className="text-eyebrow mb-4">FOR SELLERS</p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ink mb-6">
                  Maximize your sale with strategic pricing.
                </h2>
                <p className="text-taupe leading-relaxed">
                  As a certified appraiser, Stephanie brings unique insight to pricing 
                  your home. Avoid the pitfalls of overpricing or leaving money on the table 
                  with data-driven recommendations backed by market analysis.
                </p>
              </motion.div>
              <motion.div variants={fadeUpVariants} className="relative">
                <img
                  src="/images/family-walking.jpg"
                  alt="Family in neighborhood"
                  className="rounded-2xl shadow-card w-full aspect-[4/3] object-cover"
                />
              </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sellerServices.map((service, index) => (
                <motion.div
                  key={service.title}
                  variants={fadeUpVariants}
                  transition={{ delay: index * 0.1 }}
                  className="bg-sand rounded-2xl p-6 lg:p-8 shadow-soft hover:shadow-card transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center mb-5">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl text-ink mb-3">{service.title}</h3>
                  <p className="text-taupe text-sm leading-relaxed">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* For Buyers Section */}
      <section ref={buyersRef} className="py-20 lg:py-28">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            initial="hidden"
            animate={isBuyersInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="max-w-6xl mx-auto"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
              <motion.div variants={fadeUpVariants} className="relative order-2 lg:order-1">
                <img
                  src="/images/living-room-meeting.jpg"
                  alt="Real estate consultation"
                  className="rounded-2xl shadow-card w-full aspect-[4/3] object-cover"
                />
              </motion.div>
              <motion.div variants={fadeUpVariants} className="order-1 lg:order-2">
                <p className="text-eyebrow mb-4">FOR BUYERS</p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ink mb-6">
                  Buy with confidence, not guesswork.
                </h2>
                <p className="text-taupe leading-relaxed">
                  Know the true value of every property you consider. With an appraiser's 
                  eye on each listing, you'll avoid overpaying and feel secure in your investment.
                </p>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {buyerServices.map((service, index) => (
                <motion.div
                  key={service.title}
                  variants={fadeUpVariants}
                  transition={{ delay: index * 0.1 }}
                  className="bg-cream rounded-2xl p-6 lg:p-8 shadow-soft hover:shadow-card transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center mb-5">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl text-ink mb-3">{service.title}</h3>
                  <p className="text-taupe text-sm leading-relaxed">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* The Journey Section */}
      <section ref={journeyRef} className="py-20 lg:py-28 bg-cream/50">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            initial="hidden"
            animate={isJourneyInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="max-w-6xl mx-auto"
          >
            <motion.div variants={fadeUpVariants} className="text-center mb-16">
              <p className="text-eyebrow mb-4">THE PROCESS</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ink">
                Your journey, step by step.
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {journeySteps.map((step, index) => (
                <motion.div
                  key={step.number}
                  variants={fadeUpVariants}
                  transition={{ delay: index * 0.1 }}
                  className="relative bg-sand rounded-2xl p-6 lg:p-8 shadow-soft"
                >
                  <span className="absolute top-6 right-6 font-serif text-4xl text-gold/30">
                    {step.number}
                  </span>
                  <h3 className="font-serif text-xl text-ink mb-3 pr-12">{step.title}</h3>
                  <p className="text-taupe text-sm leading-relaxed">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaRef} className="py-20 lg:py-28">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            initial="hidden"
            animate={isCtaInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.h2
              variants={fadeUpVariants}
              className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ink mb-6"
            >
              Ready to make your move?
            </motion.h2>
            <motion.p
              variants={fadeUpVariants}
              className="text-taupe text-lg mb-10 max-w-2xl mx-auto"
            >
              Let's discuss your goals and create a strategy that works for you.
            </motion.p>
            <motion.div variants={fadeUpVariants}>
              <Link to="/contact" className="btn-primary">
                Book a Consultation
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default BuySellPage;
