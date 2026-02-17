import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Calendar, Home, MapPin, Users, Award, Building2, Scale, TrendingUp, FileText } from 'lucide-react';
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

const HomePage = () => {
  const heroRef = useRef(null);
  const whyRef = useRef(null);
  const servicesRef = useRef(null);
  const specializationsRef = useRef(null);
  const areasRef = useRef(null);
  const testimonialsRef = useRef(null);
  const ctaRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true });
  const isWhyInView = useInView(whyRef, { once: true, margin: '-100px' });
  const isServicesInView = useInView(servicesRef, { once: true, margin: '-100px' });
  const isSpecializationsInView = useInView(specializationsRef, { once: true, margin: '-100px' });
  const isAreasInView = useInView(areasRef, { once: true, margin: '-100px' });
  const isTestimonialsInView = useInView(testimonialsRef, { once: true, margin: '-100px' });
  const isCtaInView = useInView(ctaRef, { once: true, margin: '-100px' });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whyCards = [
    {
      icon: Award,
      title: '20+ years of insight',
      description: 'Stephanie brings more than two decades of combined experience in real estate and appraisals.',
    },
    {
      icon: Building2,
      title: 'Sales & appraisals under one roof',
      description: "Strategic pricing powered by an appraiser's eye—no conflicting opinions.",
    },
    {
      icon: MapPin,
      title: 'From Williamsburg to the OBX',
      description: 'Deep familiarity with historic and coastal markets across two states.',
    },
    {
      icon: Users,
      title: 'Boutique, one-on-one guidance',
      description: 'Direct, responsive support tailored to your unique needs and timeline.',
    },
  ];

  const specializations = [
    { icon: Home, title: 'Historic Homes', image: '/images/specialization-historic.jpg' },
    { icon: TrendingUp, title: 'Coastal Luxury', image: '/images/specialization-coastal.jpg' },
    { icon: Building2, title: 'New Construction', image: '/images/specialization-new-construction.jpg' },
    { icon: FileText, title: 'Investment Portfolios', image: '/images/specialization-investment.jpg' },
    { icon: Scale, title: 'Legal & Probate', image: '/images/specialization-legal.jpg' },
    { icon: TrendingUp, title: 'Market Consultation', image: '/images/specialization-consultation.jpg' },
  ];

  const serviceAreas = [
    {
      title: 'Williamsburg & Historic Triangle',
      description: 'Historic homes, new construction, established neighborhoods',
      image: '/images/area-williamsburg.jpg',
    },
    {
      title: 'OBX & Coastal Beach Communities',
      description: 'Beachfront, investment properties, vacation homes',
      image: '/images/area-obx.jpg',
    },
    {
      title: 'SE Virginia & NE North Carolina',
      description: 'Suburban, acreage, waterfront, rural properties',
      image: '/images/area-hampton-roads.jpg',
    },
  ];

  const testimonials = [
    {
      quote: "Stephanie's pricing guidance and appraisal insight meant we went under contract quickly and with confidence.",
      author: 'Sarah M.',
      role: 'Seller, Williamsburg',
    },
    {
      quote: "Having an appraiser's eye on each property helped us avoid over-paying and feel calm through negotiations.",
      author: 'Michael T.',
      role: 'Buyer, OBX',
    },
    {
      quote: "The report was thorough, clear, and easy to share with our attorney and financial team.",
      author: 'Jennifer L.',
      role: 'Appraisal Client',
    },
  ];

  return (
    <div className="bg-sand">
      <SEO
        seoData={{
          title: '4Loines Real Estate Services | Realtor & Certified Appraiser',
          description: 'Expertise you can trust, from Williamsburg to the OBX. Boutique real estate services paired with certified appraisal expertise—guiding you through every decision with clarity.',
          keywords: 'real estate Williamsburg, Outer Banks realtor, Virginia appraiser, North Carolina real estate, home appraisal, certified appraiser, real estate agent',
        }}
        includeStructuredData={true}
      />
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-coast-sunset.jpg"
            alt="Coastal homes at sunset"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/20 to-ink/50" />
        </div>

        {/* Content */}
        <motion.div
          initial="hidden"
          animate={isHeroInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12 pt-24 pb-16"
        >
          <div className="max-w-4xl mx-auto text-center">
            <motion.p
              variants={fadeUpVariants}
              transition={{ duration: 0.6 }}
              className="text-eyebrow text-cream/80 mb-6"
            >
              4LOINES REAL ESTATE
            </motion.p>
            <motion.h1
              variants={fadeUpVariants}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-cream leading-tight mb-6"
            >
              Expertise you can trust, from Williamsburg to the OBX.
            </motion.h1>
            <motion.p
              variants={fadeUpVariants}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-serif text-xl sm:text-2xl text-cream/90 mb-4"
            >
              Realtor & Certified Residential Appraiser
            </motion.p>
            <motion.p
              variants={fadeUpVariants}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-cream/80 text-base sm:text-lg max-w-2xl mx-auto mb-10"
            >
              4Loines Real Estate Services pairs boutique representation with 
              appraisal-level insight—guiding you through every decision with clarity, 
              from historic homes in Southeast Virginia to coastal retreats along the Outer Banks.
            </motion.p>
            <motion.div
              variants={fadeUpVariants}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link to="/contact" className="btn-gold w-full sm:w-auto">
                Schedule a Consultation
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link to="/appraisals" className="btn-secondary border-cream text-cream hover:bg-cream hover:text-ink w-full sm:w-auto">
                Explore Appraisal Services
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Why 4Loines Section */}
      <section ref={whyRef} className="py-20 lg:py-28">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            initial="hidden"
            animate={isWhyInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="max-w-6xl mx-auto"
          >
            <motion.div variants={fadeUpVariants} className="text-center mb-16">
              <p className="text-eyebrow mb-4">WHY CHOOSE US</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ink">
                Real estate and appraisal expertise, perfectly aligned.
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {whyCards.map((card, index) => (
                <motion.div
                  key={card.title}
                  variants={fadeUpVariants}
                  transition={{ delay: index * 0.1 }}
                  className="group bg-cream rounded-2xl p-6 lg:p-8 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center mb-5 group-hover:bg-gold/30 transition-colors">
                    <card.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl text-ink mb-3">{card.title}</h3>
                  <p className="text-taupe text-sm leading-relaxed">{card.description}</p>
                </motion.div>
              ))}
            </div>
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
                Buying, selling, or simply seeking clarity?
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Real Estate Sales */}
              <motion.div
                variants={fadeUpVariants}
                className="group relative bg-sand rounded-2xl overflow-hidden shadow-soft hover:shadow-card transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="/images/modern-home-exterior.jpg"
                    alt="Real Estate Sales"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 lg:p-8">
                  <h3 className="font-serif text-2xl text-ink mb-4">Real Estate Sales</h3>
                  <ul className="space-y-3 mb-6">
                    {['Pricing & market analysis', 'Listing preparation & staging advice', 'Offer strategy & negotiation', 'Contract management through closing'].map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-taupe">
                        <Check className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/buy-sell"
                    className="inline-flex items-center text-primary font-medium text-sm hover:text-brick transition-colors"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </motion.div>

              {/* Appraisal Services */}
              <motion.div
                variants={fadeUpVariants}
                transition={{ delay: 0.1 }}
                className="group relative bg-sand rounded-2xl overflow-hidden shadow-soft hover:shadow-card transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="/images/appraisal-inspection.jpg"
                    alt="Appraisal Services"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 lg:p-8">
                  <h3 className="font-serif text-2xl text-ink mb-4">Residential & Specialized Appraisals</h3>
                  <ul className="space-y-3 mb-6">
                    {['Pre-listing valuations', 'Refinance & cash purchase appraisals', 'Estate, probate & divorce', 'Investor portfolios & second opinions'].map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-taupe">
                        <Check className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/appraisals"
                    className="inline-flex items-center text-primary font-medium text-sm hover:text-brick transition-colors"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Specializations Section */}
      <section ref={specializationsRef} className="py-20 lg:py-28">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            initial="hidden"
            animate={isSpecializationsInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="max-w-6xl mx-auto"
          >
            <motion.div variants={fadeUpVariants} className="text-center mb-16">
              <p className="text-eyebrow mb-4">SPECIALIZATIONS</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ink">
                Focused expertise for complex homes and unique situations.
              </h2>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
              {specializations.map((spec, index) => (
                <motion.div
                  key={spec.title}
                  variants={fadeUpVariants}
                  transition={{ delay: index * 0.05 }}
                  className="group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer"
                >
                  <img
                    src={spec.image}
                    alt={spec.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <spec.icon className="w-6 h-6 text-gold mb-2" />
                    <h3 className="font-serif text-sm lg:text-base text-cream">{spec.title}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Service Areas Section */}
      <section ref={areasRef} className="py-20 lg:py-28 bg-cream/50">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            initial="hidden"
            animate={isAreasInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="max-w-6xl mx-auto"
          >
            <motion.div variants={fadeUpVariants} className="text-center mb-16">
              <p className="text-eyebrow mb-4">SERVICE AREAS</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ink mb-4">
                One advisor across state lines.
              </h2>
              <p className="text-taupe max-w-2xl mx-auto">
                Licensed in Virginia and North Carolina with deep knowledge of the 
                Historic Triangle and the Outer Banks.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {serviceAreas.map((area, index) => (
                <motion.div
                  key={area.title}
                  variants={fadeUpVariants}
                  transition={{ delay: index * 0.1 }}
                  className="group relative bg-sand rounded-2xl overflow-hidden shadow-soft hover:shadow-card transition-all duration-300"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={area.image}
                      alt={area.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-xl text-ink mb-2">{area.title}</h3>
                    <p className="text-taupe text-sm">{area.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div variants={fadeUpVariants} className="text-center mt-10">
              <Link
                to="/areas"
                className="inline-flex items-center text-primary font-medium hover:text-brick transition-colors"
              >
                View All Service Areas
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section ref={testimonialsRef} className="py-20 lg:py-28">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            initial="hidden"
            animate={isTestimonialsInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="max-w-6xl mx-auto"
          >
            <motion.div variants={fadeUpVariants} className="text-center mb-16">
              <p className="text-eyebrow mb-4">TESTIMONIALS</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ink">
                A track record built on clarity and follow-through.
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.author}
                  variants={fadeUpVariants}
                  transition={{ delay: index * 0.1 }}
                  className="bg-cream rounded-2xl p-6 lg:p-8 shadow-soft"
                >
                  <div className="text-gold text-4xl font-serif mb-4">"</div>
                  <p className="text-ink text-sm leading-relaxed mb-6">
                    {testimonial.quote}
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Users className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-ink text-sm">{testimonial.author}</p>
                      <p className="text-taupe text-xs">{testimonial.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div variants={fadeUpVariants} className="text-center mt-10">
              <Link
                to="/testimonials"
                className="inline-flex items-center text-primary font-medium hover:text-brick transition-colors"
              >
                Read More Testimonials
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section ref={ctaRef} className="py-20 lg:py-28 bg-brick">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            initial="hidden"
            animate={isCtaInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.h2
              variants={fadeUpVariants}
              className="font-serif text-3xl sm:text-4xl lg:text-5xl text-cream mb-6"
            >
              Ready to get clear on your next move?
            </motion.h2>
            <motion.p
              variants={fadeUpVariants}
              className="text-cream/80 text-base sm:text-lg mb-10 max-w-2xl mx-auto"
            >
              Whether you're buying, selling, or need a certified appraisal, 
              we'll respond within one business day.
            </motion.p>
            <motion.div
              variants={fadeUpVariants}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link to="/contact" className="btn-gold w-full sm:w-auto">
                <Calendar className="w-4 h-4 mr-2" />
                Schedule a Consultation
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-transparent border-2 border-cream text-cream font-sans font-medium text-sm rounded-full transition-all duration-300 hover:bg-cream hover:text-brick w-full sm:w-auto"
              >
                <FileText className="w-4 h-4 mr-2" />
                Request an Appraisal Report
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
