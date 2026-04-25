import React from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import './Navbar.css';

const Navbar = () => {
  return (
    <motion.nav 
      className="navbar"
      initial={{ y: -100, x: "-50%", opacity: 0 }}
      animate={{ y: 0, x: "-50%", opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container navbar-container">
        <a href="#" className="navbar-logo">
          STRUCT
        </a>

        <div className="navbar-links">
          <a href="#projects" className="nav-link">Projects</a>
          <span className="dot">·</span>
          <a href="#services" className="nav-link">Services <ChevronDown size={14} className="dropdown-arrow" /></a>
          <span className="dot">·</span>
          <a href="#about" className="nav-link">About</a>
        </div>

        <a href="#contact" className="btn-outline nav-btn">
          Let's talk <ArrowUpRight size={16} />
        </a>
      </div>
    </motion.nav>
  );
};

export default Navbar;
