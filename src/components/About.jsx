import React from 'react';
import { ArrowUpRight, Star, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <section id="about" className="about section-padding">
      <div className="container about-container">

        <motion.div
          className="about-content"
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="badge">About us</span>
          <h2 className="heading-md">
            <ChevronRight className="arrow-icon" size={36} strokeWidth={3} />
            Our Journey,<br />Vision, And Values
          </h2>
          <p className="about-text">
            We design and build modern websites that don’t just look good — they perform.
            From idea to launch, we focus on speed, simplicity, and results.
            Helping brands grow with powerful online presence.
          </p>
          <button className="btn-primary" onClick={scrollToContact}>
            Get Started <ArrowUpRight size={20} />
          </button>
        </motion.div>

        <motion.div
          className="about-image-wrapper"
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="floating-review">
            <div className="review-icon-wrapper">
              <Star className="review-icon" size={20} fill="var(--color-primary-light)" />
            </div>
            <div className="review-text">
              <strong>5 Star</strong>
              <span>Review</span>
            </div>
          </div>
          <img src="/assets/about_laptop.png" alt="Professional working at desk" className="about-image" />
        </motion.div>

      </div>
    </section>
  );
};

export default About;
