import React from 'react';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import './CTA.css';

const CTA = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <section className="cta-banner">
        <div className="container cta-container">
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="cta-heading">
              Apply For Free Guide.<br />
              Build Yourself With This Free Guide.
            </h2>
            <button className="btn-primary" onClick={scrollToContact}>
              Let's Connect <ArrowUpRight size={20} />
            </button>
          </motion.div>
        </div>
      </section>

      <section className="testimonial section-padding">
        <div className="container testimonial-container">
          
          <motion.div 
            className="test-image-wrapper"
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img src="/assets/about_laptop.png" alt="Professional at desk" className="test-image" />
            <div className="floating-avatars">
              <div className="avatar bg-1"></div>
              <div className="avatar bg-2"></div>
              <div className="avatar bg-3"></div>
              <div className="avatar-lines">
                <div className="line line-long"></div>
                <div className="line line-short"></div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="test-content"
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="badge">Customer Satisfaction</span>
            <h2 className="heading-md">
              <ChevronRight className="arrow-icon" size={36} strokeWidth={3} />
              Clients Adore Our Support Staff, And You Will Too
            </h2>
            <p className="test-desc">
              Best Solutions For Your Business And We Create Ideas Is And Solution 
              For Your Problem And Make Growth Solutions Offer A Range Of Services To Their Clients
            </p>
            
            <div className="test-features">
              <div className="feature">
                <h4>High Standard</h4>
                <p>High Standard Business Solutions For The Your Business Create.</p>
              </div>
              <div className="feature">
                <h4>Focus On People</h4>
                <p>High Standard Business Solutions For The Your Business Create.</p>
              </div>
            </div>
          </motion.div>

        </div>
      </section>
    </>
  );
};

export default CTA;
