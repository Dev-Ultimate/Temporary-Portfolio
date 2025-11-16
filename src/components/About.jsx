import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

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
    <section id="about" className="about-section" ref={ref} aria-label="About us section">
      <motion.div
        className="about-container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.div className="about-header" variants={itemVariants}>
          <h2 className="section-title">About Us</h2>
          <div className="title-underline"></div>
        </motion.div>

        <motion.div className="about-content" variants={itemVariants}>
          <div className="about-text">
            <p className="about-paragraph">
              We are a forward-thinking digital agency specializing in creating
              immersive web experiences that captivate audiences and drive
              results. With a passion for innovation and a commitment to
              excellence, we transform ideas into powerful digital realities.
            </p>
            <p className="about-paragraph">
              Our team of creative designers and skilled developers work in
              harmony to deliver solutions that not only meet but exceed
              expectations. From concept to launch, we're dedicated to bringing
              your vision to life with precision and artistry.
            </p>
          </div>

          <div className="about-stats">
            <motion.div
              className="stat-item"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
            >
              <div className="stat-number">50+</div>
              <div className="stat-label">Projects Completed</div>
            </motion.div>

            <motion.div
              className="stat-item"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
            >
              <div className="stat-number">100%</div>
              <div className="stat-label">Client Satisfaction</div>
            </motion.div>

            <motion.div
              className="stat-item"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
            >
              <div className="stat-number">5+</div>
              <div className="stat-label">Years Experience</div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      <div className="about-shapes">
        <motion.div
          className="about-shape-1"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        ></motion.div>
        <motion.div
          className="about-shape-2"
          animate={{
            x: [0, 30, 0],
            rotate: [0, -180, -360],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'linear',
          }}
        ></motion.div>
      </div>
    </section>
  );
}
