import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#" className="footer-logo">
              STRUCT
            </a>
            <p className="footer-desc">Building the future of digital experiences with cutting-edge design and technology. We bring your ideas to life.</p>
          </div>
          
          <div className="footer-links-grid">
            <div className="footer-col">
              <h4>Navigation</h4>
              <ul>
                <li><a href="#services">Services</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Socials</h4>
              <ul>
                <li><a href="#">Twitter <ArrowUpRight size={14}/></a></li>
                <li><a href="#">LinkedIn <ArrowUpRight size={14}/></a></li>
                <li><a href="#">Instagram <ArrowUpRight size={14}/></a></li>
                <li><a href="#">Dribbble <ArrowUpRight size={14}/></a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Struct Agency. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
      
      {/* Massive Background Text */}
      <div className="footer-bg-text">STRUCT</div>
    </footer>
  );
};

export default Footer;
