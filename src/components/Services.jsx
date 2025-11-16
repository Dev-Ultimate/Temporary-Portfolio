import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';

const services = [
  {
    id: 1,
    title: 'Web Development',
    description:
      'Custom websites and web applications built with modern technologies for optimal performance and user experience.',
    icon: '⚡',
    features: ['Responsive Design', 'Fast Performance', 'SEO Optimized', 'Scalable Architecture'],
  },
  {
    id: 2,
    title: 'UI/UX Design',
    description:
      'User-centered design solutions that combine aesthetics with functionality to create memorable digital experiences.',
    icon: '✨',
    features: ['User Research', 'Wireframing', 'Prototyping', 'Usability Testing'],
  },
  {
    id: 3,
    title: 'Social Media Graphics',
    description:
      'Eye-catching visual content tailored for social platforms to boost engagement and strengthen your brand identity.',
    icon: '🎨',
    features: ['Brand Consistency', 'Platform Optimization', 'Engaging Visuals', 'Quick Turnaround'],
  },
];

export default function Services() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [hoveredService, setHoveredService] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section id="services" className="services-section" ref={ref} aria-label="Our services section">
      <motion.div
        className="services-container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.div className="services-header" variants={itemVariants}>
          <h2 className="section-title">Our Services</h2>
          <div className="title-underline"></div>
          <p className="services-intro">
            Comprehensive digital solutions to elevate your brand
          </p>
        </motion.div>

        <div className="services-layout">
          {services.map((service, index) => (
            <motion.article
              key={service.id}
              className={`service-item service-${index + 1}`}
              variants={itemVariants}
              onHoverStart={() => setHoveredService(service.id)}
              onHoverEnd={() => setHoveredService(null)}
              whileHover={{ scale: 1.05 }}
              style={{
                gridArea: `service${index + 1}`,
              }}
            >
              <motion.div
                className="service-icon"
                animate={{
                  rotate: hoveredService === service.id ? 360 : 0,
                  scale: hoveredService === service.id ? 1.2 : 1,
                }}
                transition={{ duration: 0.5 }}
              >
                {service.icon}
              </motion.div>

              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>

              <motion.ul
                className="service-features"
                initial={{ opacity: 0, height: 0 }}
                animate={{
                  opacity: hoveredService === service.id ? 1 : 0,
                  height: hoveredService === service.id ? 'auto' : 0,
                }}
                transition={{ duration: 0.3 }}
              >
                {service.features.map((feature, idx) => (
                  <li key={idx} className="service-feature">
                    <span className="feature-bullet">→</span> {feature}
                  </li>
                ))}
              </motion.ul>

              <motion.div
                className="service-background"
                animate={{
                  scale: hoveredService === service.id ? 1 : 0,
                  opacity: hoveredService === service.id ? 1 : 0,
                }}
                transition={{ duration: 0.4 }}
              ></motion.div>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="services-cta"
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
        >
          <p>Ready to start your project?</p>
          <button
            className="services-cta-button"
            onClick={() => {
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            aria-label="Get a quote"
          >
            Get a Quote
          </button>
        </motion.div>
      </motion.div>

      <div className="services-decorations">
        <motion.div
          className="decoration-circle"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        ></motion.div>
        <motion.div
          className="decoration-line"
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        ></motion.div>
      </div>
    </section>
  );
}
