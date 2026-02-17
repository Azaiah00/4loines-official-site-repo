import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Award, Building2, Home } from 'lucide-react';
import { motion, useInView } from 'framer-motion';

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

const TestimonialsPage = () => {
  const heroRef = useRef(null);
  const testimonialsRef = useRef(null);
  const affiliationsRef = useRef(null);
  const ctaRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true });
  const isTestimonialsInView = useInView(testimonialsRef, { once: true, margin: '-100px' });
  const isAffiliationsInView = useInView(affiliationsRef, { once: true, margin: '-100px' });
  const isCtaInView = useInView(ctaRef, { once: true, margin: '-100px' });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const testimonials = [
    {
      quote: "Stephanie's pricing guidance and appraisal insight meant we went under contract quickly and with confidence. Her dual expertise was invaluable.",
      author: 'Sarah Mitchell',
      role: 'Seller, Williamsburg',
      type: 'Sale',
    },
    {
      quote: "Having an appraiser's eye on each property helped us avoid over-paying and feel calm through negotiations. We knew exactly what we were getting.",
      author: 'Michael & Jennifer Torres',
      role: 'Buyers, Outer Banks',
      type: 'Purchase',
    },
    {
      quote: "The appraisal report was thorough, clear, and easy to share with our attorney and financial team. Professional in every way.",
      author: 'Robert Chen',
      role: 'Estate Planning Client',
      type: 'Appraisal',
    },
    {
      quote: "Stephanie guided us through a complex divorce settlement with sensitivity and professionalism. Her unbiased valuation was crucial.",
      author: 'Lisa Anderson',
      role: 'Divorce Settlement',
      type: 'Appraisal',
    },
    {
      quote: "We interviewed several agents before choosing Stephanie. Her appraisal background gave us confidence in her pricing strategy—and it paid off.",
      author: 'David & Patricia Williams',
      role: 'Sellers, Hampton Roads',
      type: 'Sale',
    },
    {
      quote: "As first-time buyers, we were nervous about the process. Stephanie explained everything clearly and helped us find the perfect home within our budget.",
      author: 'Amanda Foster',
      role: 'First-Time Buyer, Williamsburg',
      type: 'Purchase',
    },
  ];

  const affiliations = [
    { name: 'NAR', fullName: 'National Association of Realtors', icon: Home },
    { name: 'VAR', fullName: 'Virginia Association of Realtors', icon: Building2 },
    { name: 'NCAR', fullName: 'North Carolina Association of Realtors', icon: Building2 },
    { name: 'AI', fullName: 'Appraisal Institute Member', icon: Award },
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
              TESTIMONIALS
            </motion.p>
            <motion.h1
              variants={fadeUpVariants}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ink leading-tight mb-6"
            >
              What Our Clients Say.
            </motion.h1>
            <motion.p
              variants={fadeUpVariants}
              className="text-taupe text-lg max-w-2xl mx-auto"
            >
              A track record built on clarity, follow-through, and results. 
              Here's what clients have to say about working with 4Loines.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section ref={testimonialsRef} className="py-20 lg:py-28 bg-cream/50">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            initial="hidden"
            animate={isTestimonialsInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="max-w-6xl mx-auto"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.author}
                  variants={fadeUpVariants}
                  transition={{ delay: index * 0.1 }}
                  className="bg-sand rounded-2xl p-6 lg:p-8 shadow-soft"
                >
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <div className="text-gold text-4xl font-serif mb-4">"</div>
                  <p className="text-ink text-sm leading-relaxed mb-6">
                    {testimonial.quote}
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-ink text-sm">{testimonial.author}</p>
                      <p className="text-taupe text-xs">{testimonial.role}</p>
                    </div>
                    <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {testimonial.type}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Professional Affiliations */}
      <section ref={affiliationsRef} className="py-20 lg:py-28">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            initial="hidden"
            animate={isAffiliationsInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.p variants={fadeUpVariants} className="text-eyebrow mb-4">
              PROFESSIONAL AFFILIATIONS
            </motion.p>
            <motion.h2
              variants={fadeUpVariants}
              className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ink mb-10"
            >
              Proudly affiliated with industry leaders.
            </motion.h2>

            <motion.div
              variants={fadeUpVariants}
              className="grid grid-cols-2 md:grid-cols-4 gap-6"
            >
              {affiliations.map((affiliation) => (
                <div
                  key={affiliation.name}
                  className="bg-cream rounded-2xl p-6 shadow-soft"
                >
                  <affiliation.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                  <p className="font-serif text-xl text-ink mb-1">{affiliation.name}</p>
                  <p className="text-taupe text-xs">{affiliation.fullName}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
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
              Join our satisfied clients.
            </motion.h2>
            <motion.p
              variants={fadeUpVariants}
              className="text-cream/80 text-lg mb-10 max-w-2xl mx-auto"
            >
              Experience the difference that appraisal-backed real estate guidance can make.
            </motion.p>
            <motion.div variants={fadeUpVariants}>
              <Link to="/contact" className="btn-gold">
                Schedule a Consultation
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default TestimonialsPage;
