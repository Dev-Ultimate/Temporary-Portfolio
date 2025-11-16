import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';

const projects = {
  completed: [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Modern online shopping experience with seamless checkout',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Web Development', 'UI/UX'],
    },
    {
      id: 2,
      title: 'Portfolio Website',
      description: 'Minimalist portfolio showcasing creative work',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Web Development', 'Design'],
    },
    {
      id: 3,
      title: 'Corporate Branding',
      description: 'Complete brand identity and digital presence',
      image: 'https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Branding', 'UI/UX'],
    },
    {
      id: 4,
      title: 'Mobile App Design',
      description: 'Intuitive mobile interface for fitness tracking',
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['UI/UX', 'Mobile'],
    },
  ],
  ongoing: [
    {
      id: 5,
      title: 'SaaS Dashboard',
      description: 'Analytics platform for business intelligence',
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Web Development', 'UI/UX'],
    },
    {
      id: 6,
      title: 'Social Media Platform',
      description: 'Next-generation community engagement app',
      image: 'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Web Development', 'Design'],
    },
  ],
};

export default function Work() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [selectedProject, setSelectedProject] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  const handleProjectClick = (project, isCompleted) => {
    if (isCompleted) {
      setSelectedProject(project);
    }
  };

  return (
    <section id="work" className="work-section" ref={ref} aria-label="Our work section">
      <motion.div
        className="work-container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.div className="work-header" variants={itemVariants}>
          <h2 className="section-title">Our Work</h2>
          <div className="title-underline"></div>
        </motion.div>

        <motion.div className="work-category" variants={itemVariants}>
          <h3 className="category-title">Completed Projects</h3>
          <motion.div className="projects-grid" variants={containerVariants}>
            {projects.completed.map((project) => (
              <motion.article
                key={project.id}
                className="project-card completed"
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                onClick={() => handleProjectClick(project, true)}
                role="button"
                tabIndex={0}
                aria-label={`View ${project.title} project`}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    handleProjectClick(project, true);
                  }
                }}
              >
                <div className="project-image-wrapper">
                  <img src={project.image} alt={project.title} className="project-image" />
                  <div className="project-overlay">
                    <span className="view-project">View Project</span>
                  </div>
                </div>
                <div className="project-info">
                  <h4 className="project-title">{project.title}</h4>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag, index) => (
                      <span key={index} className="project-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </motion.div>

        <motion.div className="work-category" variants={itemVariants}>
          <h3 className="category-title">Ongoing Projects</h3>
          <motion.div className="projects-grid" variants={containerVariants}>
            {projects.ongoing.map((project) => (
              <motion.article
                key={project.id}
                className="project-card ongoing"
                variants={itemVariants}
                whileHover={{ y: -5 }}
                aria-label={`${project.title} - In progress`}
              >
                <div className="project-image-wrapper">
                  <img src={project.image} alt={project.title} className="project-image" />
                  <div className="project-overlay ongoing-overlay">
                    <span className="ongoing-badge">In Progress</span>
                  </div>
                </div>
                <div className="project-info">
                  <h4 className="project-title">{project.title}</h4>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag, index) => (
                      <span key={index} className="project-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {selectedProject && (
        <motion.div
          className="project-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <motion.div
            className="project-modal-content"
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
            >
              ×
            </button>
            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              className="modal-image"
            />
            <h3 id="modal-title" className="modal-title">{selectedProject.title}</h3>
            <p className="modal-description">{selectedProject.description}</p>
            <div className="modal-tags">
              {selectedProject.tags.map((tag, index) => (
                <span key={index} className="modal-tag">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
