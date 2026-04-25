import React from 'react';
import { ChevronRight, ArrowUpRight, Smartphone, Globe, Network, Layers, Code, Zap, Bot } from 'lucide-react';
import { motion } from 'framer-motion';
import './Services.css';

const servicesData = [
  {
    title: 'App Development',
    description: 'Finding the best marketing solution for your business with cutting edge mobile tech.',
    icon: <Smartphone size={32} />,
    bentoClass: 'bento-large'
  },
  {
    title: 'Web Development',
    description: 'High performance web applications.',
    icon: <Globe size={32} />,
    bentoClass: 'bento-medium'
  },
  {
    title: 'System Architecture',
    description: 'Scalable cloud infrastructure.',
    icon: <Network size={32} />,
    bentoClass: 'bento-medium'
  },
  {
    title: 'UI/UX Design',
    description: 'Pixel-perfect, awe-inspiring interfaces that captivate users.',
    icon: <Layers size={32} />,
    bentoClass: 'bento-wide'
  },
  {
    title: 'AI Automations',
    description: 'Supercharge your business with intelligent automation — from AI chatbots to workflow automation that saves time and scales effortlessly.',
    icon: <Bot size={32} />,
    bentoClass: 'bento-large'
  },
  {
    title: 'Performance',
    description: 'Lightning fast load times.',
    icon: <Zap size={32} />,
    bentoClass: 'bento-small'
  },
  {
    title: 'Clean Code',
    description: 'Maintainable architecture.',
    icon: <Code size={32} />,
    bentoClass: 'bento-small'
  }
];

const Services = () => {
  const scrollToProjects = (e) => {
    e.preventDefault();
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <section id="services" className="services section-padding">
      <div className="container">
        
        <div className="services-header">
          <span className="badge">Services</span>
          <h2 className="heading-md justify-center text-light">
            <ChevronRight className="arrow-icon" size={40} strokeWidth={4} />
            We Offer A Wide Range Of<br />Design Services.
          </h2>
        </div>

        <div className="services-bento-grid">
          {servicesData.map((service, index) => (
            <motion.div 
              key={index}
              className={`service-card glass-card interactive ${service.bentoClass}`}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="service-content">
                <div className="service-icon-wrapper">
                  {service.icon}
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
                <div className="service-link-wrapper">
                  <a href="#projects" className="service-link" onClick={scrollToProjects}>
                    Explore <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
              <div className="card-glow"></div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
