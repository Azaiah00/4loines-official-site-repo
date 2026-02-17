import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, MapPin, Home, ChevronDown, ChevronUp, ExternalLink, FileText, Calculator, Heart } from 'lucide-react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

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

const ResourcesPage = () => {
  const heroRef = useRef(null);
  const resourcesRef = useRef(null);
  const faqRef = useRef(null);
  const linksRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true });
  const isResourcesInView = useInView(resourcesRef, { once: true, margin: '-100px' });
  const isFaqInView = useInView(faqRef, { once: true, margin: '-100px' });
  const isLinksInView = useInView(linksRef, { once: true, margin: '-100px' });

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const resources = [
    {
      icon: FileText,
      title: 'Preparing for Your Appraisal',
      description: 'Learn how to prepare your home for an appraisal inspection to ensure an accurate valuation.',
      link: '#',
    },
    {
      icon: TrendingUp,
      title: 'Market Value vs. Price',
      description: 'Understanding the difference between market value, list price, and sale price.',
      link: '#',
    },
    {
      icon: MapPin,
      title: 'Buying Across State Lines',
      description: 'What to know when purchasing property in a different state than where you live.',
      link: '#',
    },
    {
      icon: Home,
      title: 'Appraisal-Backed Selling',
      description: 'How a pre-listing appraisal can help you price your home strategically.',
      link: '#',
    },
  ];

  const faqs = [
    {
      question: 'How do I know if I\'m ready to buy a home?',
      answer: 'Consider your financial stability, credit score, savings for a down payment, and how long you plan to stay in the area. Generally, you should plan to stay in a home for at least 3-5 years to recoup closing costs and build equity.',
    },
    {
      question: 'What\'s the difference between pre-qualified and pre-approved?',
      answer: 'Pre-qualification is an informal estimate of how much you might be able to borrow based on self-reported information. Pre-approval is a formal process where a lender verifies your financial information and commits to lending you a specific amount.',
    },
    {
      question: 'How much should I budget for closing costs?',
      answer: 'Closing costs typically range from 2-5% of the purchase price. These include loan origination fees, appraisal fees, title insurance, attorney fees, and prepaid items like property taxes and homeowners insurance.',
    },
  ];

  const helpfulLinks = [
    {
      icon: Heart,
      title: 'Homes for Heroes',
      description: 'Special savings for military, first responders, healthcare workers, and teachers.',
      link: 'https://www.homesforheroes.com',
      external: true,
    },
    {
      icon: Calculator,
      title: 'What\'s My Home Worth?',
      description: 'Request a complimentary market analysis of your property.',
      link: '/contact',
      external: false,
    },
  ];

  return (
    <div className="bg-sand min-h-screen pt-20">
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
              RESOURCES
            </motion.p>
            <motion.h1
              variants={fadeUpVariants}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ink leading-tight mb-6"
            >
              Resources & FAQs.
            </motion.h1>
            <motion.p
              variants={fadeUpVariants}
              className="text-taupe text-lg max-w-2xl mx-auto"
            >
              Helpful information for buyers, sellers, and anyone navigating 
              the real estate and appraisal process.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Resources Section */}
      <section ref={resourcesRef} className="py-20 lg:py-28 bg-cream/50">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            initial="hidden"
            animate={isResourcesInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="max-w-6xl mx-auto"
          >
            <motion.div variants={fadeUpVariants} className="text-center mb-16">
              <p className="text-eyebrow mb-4">HELPFUL GUIDES</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ink">
                Resources for every step.
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {resources.map((resource, index) => (
                <motion.div
                  key={resource.title}
                  variants={fadeUpVariants}
                  transition={{ delay: index * 0.1 }}
                  className="group bg-sand rounded-2xl p-6 lg:p-8 shadow-soft hover:shadow-card transition-all duration-300"
                >
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                      <resource.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-serif text-xl text-ink mb-2">{resource.title}</h3>
                      <p className="text-taupe text-sm leading-relaxed mb-4">
                        {resource.description}
                      </p>
                      <Link
                        to={resource.link}
                        className="inline-flex items-center text-primary font-medium text-sm hover:text-brick transition-colors"
                      >
                        Read More
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section ref={faqRef} className="py-20 lg:py-28">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            initial="hidden"
            animate={isFaqInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="max-w-3xl mx-auto"
          >
            <motion.div variants={fadeUpVariants} className="text-center mb-16">
              <p className="text-eyebrow mb-4">FAQ</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ink">
                Common questions from homebuyers.
              </h2>
            </motion.div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  variants={fadeUpVariants}
                  transition={{ delay: index * 0.1 }}
                  className="bg-cream rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left"
                  >
                    <span className="font-serif text-lg text-ink pr-4">{faq.question}</span>
                    {openFaq === index ? (
                      <ChevronUp className="w-5 h-5 text-primary flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-primary flex-shrink-0" />
                    )}
                  </button>
                  <AnimatePresence>
                    {openFaq === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-6">
                          <p className="text-taupe text-sm leading-relaxed">{faq.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Helpful Links Section */}
      <section ref={linksRef} className="py-20 lg:py-28 bg-cream/50">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            initial="hidden"
            animate={isLinksInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="max-w-4xl mx-auto"
          >
            <motion.div variants={fadeUpVariants} className="text-center mb-16">
              <p className="text-eyebrow mb-4">HELPFUL LINKS</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ink">
                External resources.
              </h2>
            </motion.div>

            <motion.div variants={fadeUpVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {helpfulLinks.map((link) => (
                <Link
                  key={link.title}
                  to={link.link}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className="group bg-sand rounded-2xl p-6 lg:p-8 shadow-soft hover:shadow-card transition-all duration-300"
                >
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                      <link.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-serif text-xl text-ink">{link.title}</h3>
                        {link.external && (
                          <ExternalLink className="w-4 h-4 text-taupe" />
                        )}
                      </div>
                      <p className="text-taupe text-sm leading-relaxed">
                        {link.description}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ResourcesPage;
