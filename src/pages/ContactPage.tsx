import { useEffect, useRef, useState } from 'react';
import { Phone, Mail, MapPin, Send, Check, Calendar, FileText, Clock } from 'lucide-react';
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

const ContactPage = () => {
  const heroRef = useRef(null);
  const formRef = useRef(null);
  const infoRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true });
  const isFormInView = useInView(formRef, { once: true, margin: '-100px' });
  const isInfoInView = useInView(infoRef, { once: true, margin: '-100px' });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: '',
    propertyAddress: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        serviceType: '',
        propertyAddress: '',
        message: '',
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      label: 'Phone',
      value: '757.751.5571',
      href: 'tel:757.751.5571',
    },
    {
      icon: Mail,
      label: 'Email',
      value: '4LoinesREServices@gmail.com',
      href: 'mailto:4LoinesREServices@gmail.com',
    },
    {
      icon: MapPin,
      label: 'Service Area',
      value: 'SE Virginia & NE North Carolina',
      href: '/areas',
    },
  ];

  const serviceTypes = [
    { value: '', label: 'Select a service type' },
    { value: 'buy', label: 'Buying a Home' },
    { value: 'sell', label: 'Selling a Home' },
    { value: 'appraisal', label: 'Appraisal Services' },
    { value: 'consultation', label: 'General Consultation' },
    { value: 'other', label: 'Other' },
  ];

  return (
    <div className="bg-sand min-h-screen pt-20">
      <SEO
        seoData={{
          title: 'Contact 4Loines Real Estate | Schedule a Consultation',
          description: 'Whether you\'re buying, selling, or need a certified appraisal, we\'re here to help. Reach out and we\'ll respond within one business day.',
          keywords: 'contact realtor Williamsburg, schedule appraisal, real estate consultation Virginia',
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
              CONTACT
            </motion.p>
            <motion.h1
              variants={fadeUpVariants}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ink leading-tight mb-6"
            >
              Start Your Consultation.
            </motion.h1>
            <motion.p
              variants={fadeUpVariants}
              className="text-taupe text-lg max-w-2xl mx-auto"
            >
              Whether you're buying, selling, or need a certified appraisal, 
              we're here to help. Reach out and we'll respond within one business day.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 lg:py-28 bg-cream/50">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
              {/* Contact Info */}
              <motion.div
                ref={infoRef}
                initial="hidden"
                animate={isInfoInView ? 'visible' : 'hidden'}
                variants={staggerContainer}
                className="lg:col-span-2"
              >
                <motion.div variants={fadeUpVariants} className="mb-10">
                  <h2 className="font-serif text-2xl text-ink mb-6">Get in Touch</h2>
                  <div className="space-y-6">
                    {contactInfo.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        className="flex items-start gap-4 group"
                      >
                        <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/30 transition-colors">
                          <item.icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-taupe text-xs uppercase tracking-wider mb-1">
                            {item.label}
                          </p>
                          <p className="text-ink font-medium group-hover:text-primary transition-colors">
                            {item.value}
                          </p>
                        </div>
                      </a>
                    ))}
                  </div>
                </motion.div>

                <motion.div variants={fadeUpVariants} className="bg-sand rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="w-5 h-5 text-gold" />
                    <h3 className="font-serif text-lg text-ink">Response Time</h3>
                  </div>
                  <p className="text-taupe text-sm leading-relaxed">
                    We typically respond to all inquiries within one business day. 
                    For urgent matters, please call directly.
                  </p>
                </motion.div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                ref={formRef}
                initial="hidden"
                animate={isFormInView ? 'visible' : 'hidden'}
                variants={staggerContainer}
                className="lg:col-span-3"
              >
                <motion.div
                  variants={fadeUpVariants}
                  className="bg-sand rounded-2xl p-6 lg:p-10 shadow-soft"
                >
                  {isSubmitted ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                        <Check className="w-8 h-8 text-green-600" />
                      </div>
                      <h3 className="font-serif text-2xl text-ink mb-3">
                        Message Sent!
                      </h3>
                      <p className="text-taupe">
                        Thank you for reaching out. We'll be in touch within one business day.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium text-ink mb-2">
                            Name *
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl border border-ink/10 bg-cream text-ink placeholder:text-taupe/50 focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all"
                            placeholder="Your name"
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-ink mb-2">
                            Email *
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl border border-ink/10 bg-cream text-ink placeholder:text-taupe/50 focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all"
                            placeholder="your@email.com"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="phone" className="block text-sm font-medium text-ink mb-2">
                            Phone
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl border border-ink/10 bg-cream text-ink placeholder:text-taupe/50 focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all"
                            placeholder="(757) 555-0000"
                          />
                        </div>
                        <div>
                          <label htmlFor="serviceType" className="block text-sm font-medium text-ink mb-2">
                            Service Type *
                          </label>
                          <select
                            id="serviceType"
                            name="serviceType"
                            required
                            value={formData.serviceType}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl border border-ink/10 bg-cream text-ink focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all appearance-none cursor-pointer"
                          >
                            {serviceTypes.map((type) => (
                              <option key={type.value} value={type.value}>
                                {type.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="propertyAddress" className="block text-sm font-medium text-ink mb-2">
                          Property Address (optional)
                        </label>
                        <input
                          type="text"
                          id="propertyAddress"
                          name="propertyAddress"
                          value={formData.propertyAddress}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-ink/10 bg-cream text-ink placeholder:text-taupe/50 focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all"
                          placeholder="123 Main St, City, State"
                        />
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-ink mb-2">
                          Message *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={5}
                          value={formData.message}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-ink/10 bg-cream text-ink placeholder:text-taupe/50 focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all resize-none"
                          placeholder="Tell us about your needs..."
                        />
                      </div>

                      <button
                        type="submit"
                        className="btn-primary w-full justify-center"
                      >
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </button>
                    </form>
                  )}
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-20 lg:py-28">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            initial="hidden"
            animate={isFormInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="max-w-4xl mx-auto"
          >
            <motion.div variants={fadeUpVariants} className="text-center mb-10">
              <h2 className="font-serif text-2xl text-ink mb-4">Prefer to schedule directly?</h2>
              <p className="text-taupe">Choose the option that works best for you.</p>
            </motion.div>

            <motion.div
              variants={fadeUpVariants}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <a
                href="tel:757.751.5571"
                className="flex items-center justify-center gap-3 bg-cream rounded-2xl p-6 shadow-soft hover:shadow-card transition-all duration-300"
              >
                <Calendar className="w-6 h-6 text-primary" />
                <span className="font-medium text-ink">Schedule a Call</span>
              </a>
              <a
                href="mailto:4LoinesREServices@gmail.com?subject=Appraisal%20Request"
                className="flex items-center justify-center gap-3 bg-cream rounded-2xl p-6 shadow-soft hover:shadow-card transition-all duration-300"
              >
                <FileText className="w-6 h-6 text-primary" />
                <span className="font-medium text-ink">Request Appraisal by Email</span>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
