import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, MapPin, Briefcase, Users, Star, Shield, Heart } from 'lucide-react';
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

const AboutPage = () => {
  const heroRef = useRef(null);
  const bioRef = useRef(null);
  const statsRef = useRef(null);
  const valuesRef = useRef(null);
  const credentialsRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true });
  const isBioInView = useInView(bioRef, { once: true, margin: '-100px' });
  const isStatsInView = useInView(statsRef, { once: true, margin: '-100px' });
  const isValuesInView = useInView(valuesRef, { once: true, margin: '-100px' });
  const isCredentialsInView = useInView(credentialsRef, { once: true, margin: '-100px' });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const stats = [
    { number: '20+', label: 'Years Experience', icon: Briefcase },
    { number: '2', label: 'States Licensed', icon: MapPin },
    { number: 'Dual', label: 'Agent & Appraiser', icon: Award },
    { number: 'Local', label: 'Regional Expertise', icon: Users },
  ];

  const values = [
    {
      icon: Shield,
      title: 'Unbiased Advice',
      description: 'As both agent and appraiser, I provide objective guidance rooted in data, not commission pressure. Your best interest is always the priority.',
    },
    {
      icon: MapPin,
      title: 'Regional Devotion',
      description: 'Deep knowledge of Williamsburg, the Outer Banks, and everything in between. I understand the nuances that affect value in each market.',
    },
    {
      icon: Heart,
      title: 'Personal Service',
      description: 'Direct communication from start to finish. No handoffs, no surprises—just responsive, attentive service tailored to your needs.',
    },
  ];

  const credentials = [
    'NAR Member',
    'VA Licensed Broker',
    'NC Licensed Broker',
    'Certified Residential Appraiser',
    'REALTOR®',
  ];

  return (
    <div className="bg-sand min-h-screen pt-20">
      <SEO
        seoData={{
          title: 'About Stephanie Forloines | 4Loines Real Estate',
          description: 'Meet Stephanie Forloines: Licensed Realtor, Certified Appraiser, and your trusted advisor for real estate across Southeast Virginia and Northeast North Carolina.',
          keywords: 'Stephanie Forloines, Williamsburg realtor, certified appraiser Virginia, real estate agent North Carolina',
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
              ABOUT
            </motion.p>
            <motion.h1
              variants={fadeUpVariants}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ink leading-tight mb-6"
            >
              Meet Stephanie Forloines.
            </motion.h1>
            <motion.p
              variants={fadeUpVariants}
              className="text-taupe text-lg max-w-2xl mx-auto"
            >
              Licensed Realtor, Certified Appraiser, and your trusted advisor 
              for real estate across Southeast Virginia and Northeast North Carolina.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Bio Section */}
      <section ref={bioRef} className="py-20 lg:py-28 bg-cream/50">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            initial="hidden"
            animate={isBioInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="max-w-6xl mx-auto"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <motion.div variants={fadeUpVariants} className="relative">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-card">
                  <img
                    src="/images/stephanie-profile.jpg"
                    alt="Stephanie Forloines"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-gold rounded-2xl p-6 shadow-card hidden lg:block">
                  <p className="font-serif text-2xl text-ink">20+</p>
                  <p className="text-ink/70 text-sm">Years of Experience</p>
                </div>
              </motion.div>

              <motion.div variants={fadeUpVariants}>
                <h2 className="font-serif text-3xl sm:text-4xl text-ink mb-6">
                  A unique perspective that few can match.
                </h2>
                <div className="space-y-4 text-taupe leading-relaxed">
                  <p>
                    With over 20 years of experience across the real estate spectrum, 
                    Stephanie Forloines has built her career on a foundation of deep 
                    market knowledge and a commitment to independent, data-driven advice.
                  </p>
                  <p>
                    As both a Licensed Realtor/Broker and a Certified Residential 
                    Appraiser, Stephanie offers a unique perspective that few in the 
                    industry can match. This dual expertise means clients receive 
                    appraisal-backed pricing guidance, strategic market analysis, and 
                    unbiased advice throughout every transaction.
                  </p>
                  <p>
                    From historic homes in Williamsburg to coastal retreats along the 
                    Outer Banks, Stephanie has guided hundreds of clients through every 
                    market condition. Her boutique approach ensures direct, responsive 
                    service—from first consultation to closing (or final appraisal report).
                  </p>
                  <p>
                    Licensed in both Virginia and North Carolina, Stephanie serves clients 
                    across the entire region with the same dedication to clarity, integrity, 
                    and results.
                  </p>
                </div>
                <div className="mt-8">
                  <Link to="/contact" className="btn-primary">
                    Get in Touch
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-20 lg:py-28">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            initial="hidden"
            animate={isStatsInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="max-w-6xl mx-auto"
          >
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  variants={fadeUpVariants}
                  transition={{ delay: index * 0.1 }}
                  className="bg-cream rounded-2xl p-6 lg:p-8 text-center shadow-soft"
                >
                  <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <p className="font-serif text-3xl lg:text-4xl text-ink mb-1">{stat.number}</p>
                  <p className="text-taupe text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section ref={valuesRef} className="py-20 lg:py-28 bg-cream/50">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            initial="hidden"
            animate={isValuesInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="max-w-6xl mx-auto"
          >
            <motion.div variants={fadeUpVariants} className="text-center mb-16">
              <p className="text-eyebrow mb-4">OUR VALUES</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ink">
                The principles that guide our work.
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  variants={fadeUpVariants}
                  transition={{ delay: index * 0.1 }}
                  className="bg-sand rounded-2xl p-6 lg:p-8 shadow-soft"
                >
                  <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center mb-5">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl text-ink mb-3">{value.title}</h3>
                  <p className="text-taupe text-sm leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Credentials Section */}
      <section ref={credentialsRef} className="py-20 lg:py-28">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            initial="hidden"
            animate={isCredentialsInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.p variants={fadeUpVariants} className="text-eyebrow mb-4">
              CREDENTIALS
            </motion.p>
            <motion.h2
              variants={fadeUpVariants}
              className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ink mb-10"
            >
              Professional affiliations & licenses.
            </motion.h2>

            <motion.div
              variants={fadeUpVariants}
              className="flex flex-wrap justify-center gap-4"
            >
              {credentials.map((credential) => (
                <div
                  key={credential}
                  className="inline-flex items-center gap-2 bg-cream rounded-full px-5 py-3 shadow-soft"
                >
                  <Star className="w-4 h-4 text-gold" />
                  <span className="text-ink text-sm font-medium">{credential}</span>
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeUpVariants} className="mt-12">
              <Link to="/contact" className="btn-primary">
                Work With Stephanie
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
