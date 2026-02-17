import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, TrendingUp, Users, Check } from 'lucide-react';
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

const AreasPage = () => {
  const heroRef = useRef(null);
  const areasRef = useRef(null);
  const whyRef = useRef(null);
  const ctaRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true });
  const isAreasInView = useInView(areasRef, { once: true, margin: '-100px' });
  const isWhyInView = useInView(whyRef, { once: true, margin: '-100px' });
  const isCtaInView = useInView(ctaRef, { once: true, margin: '-100px' });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const serviceAreas = [
    {
      title: 'Williamsburg & Historic Triangle',
      description: 'Historic homes, new construction, and established neighborhoods in one of Virginia\'s most charming regions.',
      features: ['Colonial Williamsburg area', 'Kingsmill & Ford\'s Colony', 'New Town & City Center', 'James City County'],
      image: '/images/area-williamsburg.jpg',
    },
    {
      title: 'Outer Banks (OBX) & Coastal NC',
      description: 'Beachfront properties, investment homes, and vacation rentals along North Carolina\'s stunning coastline.',
      features: ['Duck & Southern Shores', 'Kitty Hawk & Kill Devil Hills', 'Nags Head & Hatteras', 'Corolla & 4x4 beaches'],
      image: '/images/area-obx.jpg',
    },
    {
      title: 'Southeast Virginia (Hampton Roads)',
      description: 'Suburban communities, waterfront properties, and diverse neighborhoods throughout Hampton Roads.',
      features: ['Virginia Beach', 'Norfolk & Chesapeake', 'Suffolk & Portsmouth', 'Isle of Wight County'],
      image: '/images/area-hampton-roads.jpg',
    },
    {
      title: 'Northeast North Carolina',
      description: 'Rural acreage, growing communities, and land development opportunities in scenic northeastern NC.',
      features: ['Currituck County', 'Dare County mainland', 'Camden & Pasquotank', 'Perquimans & Chowan'],
      image: '/images/area-ne-nc.jpg',
    },
  ];

  const whyRegional = [
    {
      icon: TrendingUp,
      title: 'Market Nuances',
      description: 'Each area has unique market dynamics. Historic Williamsburg values differ from OBX vacation properties, and I understand those distinctions.',
    },
    {
      icon: MapPin,
      title: 'Cross-Border Licensing',
      description: 'Licensed in both Virginia and North Carolina, I can serve clients regardless of which side of the state line their property sits.',
    },
    {
      icon: Users,
      title: 'Network of Pros',
      description: 'Established relationships with inspectors, contractors, attorneys, and lenders across the entire region.',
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
              SERVICE AREAS
            </motion.p>
            <motion.h1
              variants={fadeUpVariants}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ink leading-tight mb-6"
            >
              From Williamsburg to the Outer Banks.
            </motion.h1>
            <motion.p
              variants={fadeUpVariants}
              className="text-taupe text-lg max-w-2xl mx-auto"
            >
              Deep local knowledge across Southeast Virginia and Northeast North Carolina, 
              from historic neighborhoods to coastal communities.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Areas Grid */}
      <section ref={areasRef} className="py-20 lg:py-28 bg-cream/50">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            initial="hidden"
            animate={isAreasInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="max-w-6xl mx-auto"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {serviceAreas.map((area, index) => (
                <motion.div
                  key={area.title}
                  variants={fadeUpVariants}
                  transition={{ delay: index * 0.1 }}
                  className="group bg-sand rounded-2xl overflow-hidden shadow-soft hover:shadow-card transition-all duration-300"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={area.image}
                      alt={area.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 lg:p-8">
                    <h3 className="font-serif text-2xl text-ink mb-3">{area.title}</h3>
                    <p className="text-taupe text-sm leading-relaxed mb-4">
                      {area.description}
                    </p>
                    <ul className="space-y-2">
                      {area.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-ink/80">
                          <Check className="w-4 h-4 text-gold" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Regional Knowledge Section */}
      <section ref={whyRef} className="py-20 lg:py-28">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            initial="hidden"
            animate={isWhyInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="max-w-6xl mx-auto"
          >
            <motion.div variants={fadeUpVariants} className="text-center mb-16">
              <p className="text-eyebrow mb-4">WHY IT MATTERS</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ink">
                Why regional knowledge matters.
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {whyRegional.map((item, index) => (
                <motion.div
                  key={item.title}
                  variants={fadeUpVariants}
                  transition={{ delay: index * 0.1 }}
                  className="bg-cream rounded-2xl p-6 lg:p-8 shadow-soft text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-5">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl text-ink mb-3">{item.title}</h3>
                  <p className="text-taupe text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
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
              Looking to buy or sell in one of these areas?
            </motion.h2>
            <motion.p
              variants={fadeUpVariants}
              className="text-cream/80 text-lg mb-10 max-w-2xl mx-auto"
            >
              Let's discuss your goals and how my local expertise can help you achieve them.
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

export default AreasPage;
