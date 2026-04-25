import React, { useRef, useState } from 'react';
import { ArrowUpRight, Sparkles, Zap, ChevronRight } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  const btnRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e) => {
    if (!btnRef.current) return;
    const { left, top, width, height } = btnRef.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set((e.clientX - centerX) * 0.3);
    y.set((e.clientY - centerY) * 0.3);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Text Reveal Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const childVariants = {
    hidden: { y: 100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  return (
    <section className="hero">
      <div className="container hero-container">

        {/* Floating Icons */}
        <motion.div
          className="floating-icon icon-left"
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Sparkles size={40} color="var(--color-primary-light)" />
        </motion.div>

        <motion.div
          className="floating-icon icon-right"
          animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <Zap size={48} color="var(--color-text-light)" />
        </motion.div>

        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <h1 className="heading-xl text-light">
            <span className="title-row">
              <motion.span variants={childVariants} className="arrow-accent"><ChevronRight size={64} strokeWidth={4} /></motion.span>
              <motion.span variants={childVariants}>Innovating Your</motion.span>
            </span>
            <span className="title-row overflow-hidden">
              <motion.span variants={childVariants} className="text-gradient">Digital World</motion.span>
              <motion.span variants={childVariants}>With Us</motion.span>
            </span>
          </h1>
          <motion.p variants={childVariants} className="hero-subtitle">
            We design websites that are fast, simple, and focused on real results.
            From idea to launch, We help brands grow with powerful online presence.
          </motion.p>

          <motion.div variants={childVariants} className="btn-wrapper">
            <motion.button
              ref={btnRef}
              className="btn-primary hero-btn interactive"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onClick={scrollToContact}
              style={{ x: mouseXSpring, y: mouseYSpring }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started <ArrowUpRight size={20} />
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-image-wrapper"
          initial={{ y: 150, opacity: 0, rotateX: 20 }}
          animate={{ y: 0, opacity: 1, rotateX: 0 }}
          transition={{ duration: 1.5, delay: 0.8, type: "spring", stiffness: 50 }}
          style={{ perspective: 1000 }}
        >
          <div className="image-border glass-effect">
            <img src="/assets/hero_mockup.png" alt="App mockup showcase" className="hero-image" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
