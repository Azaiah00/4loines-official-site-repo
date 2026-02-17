import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, Building2, Scale, FileText, Landmark, Briefcase, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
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

const AppraisalsPage = () => {
  const heroRef = useRef(null);
  const servicesRef = useRef(null);
  const clientsRef = useRef(null);
  const faqRef = useRef(null);
  const ctaRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true });
  const isServicesInView = useInView(servicesRef, { once: true, margin: '-100px' });
  const isClientsInView = useInView(clientsRef, { once: true, margin: '-100px' });
  const isFaqInView = useInView(faqRef, { once: true, margin: '-100px' });
  const isCtaInView = useInView(ctaRef, { once: true, margin: '-100px' });

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const appraisalServices = [
    {
      icon: Home,
      title: 'Pre-Listing Valuations',
      description: 'Know your home\'s true market value before listing. Avoid overpricing or leaving money on the table with a professional appraisal.',
    },
    {
      icon: Landmark,
      title: 'Refinance Appraisals',
      description: 'Accurate valuations for mortgage refinancing, helping you secure the best rates and terms.',
    },
    {
      icon: Building2,
      title: 'Cash Purchase Appraisals',
      description: 'Independent verification of value for cash buyers, ensuring your investment is sound.',
    },
    {
      icon: FileText,
      title: 'Estate & Probate',
      description: 'Comprehensive appraisals for estate planning, probate proceedings, and tax purposes.',
    },
    {
      icon: FileText,
      title: 'Dwelling Measurement & Sketch',
      description: 'Precise square footage measurements and professional sketches to support listings, appraisals, and disputes.',
    },
    {
      icon: Scale,
      title: 'Divorce Settlements',
      description: 'Fair, unbiased property valuations to facilitate equitable distribution of assets.',
    },
    {
      icon: Briefcase,
      title: 'Investor & Portfolio',
      description: 'Valuation services for investment properties, portfolios, and 1031 exchanges.',
    },
  ];

  const clientTypes = [
    {
      icon: Home,
      title: 'Homeowners',
      description: 'Pre-listing valuations, refinance support, and peace of mind for your largest investment.',
    },
    {
      icon: Scale,
      title: 'Attorneys',
      description: 'Expert witness testimony, divorce and estate valuations, litigation support.',
    },
    {
      icon: Landmark,
      title: 'Lenders & Investors',
      description: 'Reliable valuations for lending decisions, portfolio management, and investment analysis.',
    },
  ];

  const faqs = [
    {
      question: 'What is the difference between an appraisal and a market analysis?',
      answer: 'A market analysis (CMA) is typically provided by real estate agents and gives a range of estimated values based on comparable sales. An appraisal is a formal, unbiased valuation performed by a certified appraiser that follows strict USPAP standards and can be used for legal, tax, and lending purposes.',
    },
    {
      question: 'How long does an appraisal take?',
      answer: 'Most residential appraisals are completed within 3-5 business days from the inspection date. Rush services are available for time-sensitive situations. The inspection itself typically takes 30-60 minutes depending on the property size.',
    },
    {
      question: 'What does an appraisal cost?',
      answer: 'Appraisal fees vary based on property type, location, and complexity. Standard single-family home appraisals typically range from $400-$600. Specialized properties, estates, and rush orders may incur additional fees. Contact us for a specific quote.',
    },
    {
      question: 'Can I use an appraisal for multiple purposes?',
      answer: 'While an appraisal provides an accurate valuation at a specific point in time, different purposes (lending, estate, legal) may have specific requirements. We can discuss your needs and ensure the appraisal meets all necessary standards for your situation.',
    },
  ];

  return (
    <div className="bg-sand min-h-screen pt-20">
      <SEO
        seoData={{
          title: 'Residential Appraisals | 4Loines Real Estate Services',
          description: 'Certified, unbiased valuations for homeowners, attorneys, lenders, and investors across Southeast Virginia and Northeast North Carolina.',
          keywords: 'home appraisal Virginia, certified appraiser, property valuation, estate appraisal, probate appraisal, divorce appraisal',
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
              APPRAISAL SERVICES
            </motion.p>
            <motion.h1
              variants={fadeUpVariants}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ink leading-tight mb-6"
            >
              Residential Appraisals You Can Rely On.
            </motion.h1>
            <motion.p
              variants={fadeUpVariants}
              className="text-taupe text-lg max-w-2xl mx-auto mb-10"
            >
              Certified, unbiased valuations for homeowners, attorneys, lenders, and investors 
              across Southeast Virginia and Northeast North Carolina.
            </motion.p>
            <motion.div variants={fadeUpVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="btn-primary">
                Request an Appraisal
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section ref={servicesRef} className="py-20 lg:py-28 bg-cream/50">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            initial="hidden"
            animate={isServicesInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="max-w-6xl mx-auto"
          >
            <motion.div variants={fadeUpVariants} className="text-center mb-16">
              <p className="text-eyebrow mb-4">OUR SERVICES</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ink">
                Comprehensive appraisal solutions.
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {appraisalServices.map((service, index) => (
                <motion.div
                  key={service.title}
                  variants={fadeUpVariants}
                  transition={{ delay: index * 0.1 }}
                  className={`bg-sand rounded-2xl p-6 lg:p-8 shadow-soft hover:shadow-card transition-all duration-300 ${
                    index === appraisalServices.length - 1 ? 'lg:col-start-2' : ''
                  }`}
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

      {/* Who We Serve Section */}
      <section ref={clientsRef} className="py-20 lg:py-28">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            initial="hidden"
            animate={isClientsInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="max-w-6xl mx-auto"
          >
            <motion.div variants={fadeUpVariants} className="text-center mb-16">
              <p className="text-eyebrow mb-4">WHO WE SERVE</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ink">
                Trusted by homeowners and professionals alike.
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {clientTypes.map((client, index) => (
                <motion.div
                  key={client.title}
                  variants={fadeUpVariants}
                  transition={{ delay: index * 0.1 }}
                  className="bg-cream rounded-2xl p-6 lg:p-8 shadow-soft text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-5">
                    <client.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl text-ink mb-3">{client.title}</h3>
                  <p className="text-taupe text-sm leading-relaxed">{client.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section ref={faqRef} className="py-20 lg:py-28 bg-cream/50">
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
                Common questions about appraisals.
              </h2>
            </motion.div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  variants={fadeUpVariants}
                  transition={{ delay: index * 0.1 }}
                  className="bg-sand rounded-2xl overflow-hidden"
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
              Ready for a professional appraisal?
            </motion.h2>
            <motion.p
              variants={fadeUpVariants}
              className="text-taupe text-lg mb-10 max-w-2xl mx-auto"
            >
              Contact us today to schedule your appraisal or request a quote. 
              We typically respond within one business day.
            </motion.p>
            <motion.div variants={fadeUpVariants}>
              <Link to="/contact" className="btn-primary">
                Request an Appraisal
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AppraisalsPage;
