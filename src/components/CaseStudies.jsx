import React, { useState } from 'react';
import { ChevronRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './CaseStudies.css';

const projects = [
  {
    id: 5,
    title: "Knotico Store",
    subtitle: "E-Commerce Web App",
    description:
      "A fully functional e-commerce storefront for handcrafted wool knotting products — featuring product listings, custom orders, and a seamless shopping experience built for real conversions.",
    url: "https://www.knotico.store/",
    screenshot: "https://res.cloudinary.com/dqqbt4hlx/image/upload/f_auto,q_auto/Screenshot_2026-04-25_143806_l51ee7",
    tags: ["E-Commerce", "Web App", "Store"],
    featured: true,
  },
  {
    id: 2,
    title: "Season5 Events",
    subtitle: "Event Planning Platform",
    description:
      "Hyderabad's premier event management site — crafting unforgettable weddings, corporate galas, and celebrations with elegance, precision, and passion.",
    url: "https://season5events.vercel.app/",
    screenshot: "https://res.cloudinary.com/dqqbt4hlx/image/upload/q_auto/f_auto/v1777110647/Screenshot_2026-04-25_143839_b7vwgx.png",
    tags: ["Landing Page", "Events", "Branding"],
    featured: false,
  },
  {
    id: 4,
    title: "CNation PartyPlace",
    subtitle: "Party Venue & Bookings",
    description:
      "A luxury private theater party venue — birthdays, anniversaries & proposals in a cinematic setting with immersive booking funnel and gallery.",
    url: "https://cnation-partyplace.vercel.app/",
    screenshot: "https://res.cloudinary.com/dqqbt4hlx/image/upload/q_auto/f_auto/v1777110598/Screenshot_2026-04-25_143909_xzvxjk.png",
    tags: ["Landing Page", "Entertainment", "Bookings"],
    featured: false,
  },
  {
    id: 1,
    title: "RukRams Era",
    subtitle: "Private Theater Experience",
    description:
      "Vijayawada's premier private theatre — a luxury cinematic landing page with dark gold aesthetics, scroll animations, and an immersive booking experience.",
    url: "https://rukrams-era-landing.vercel.app/",
    screenshot: "https://res.cloudinary.com/dqqbt4hlx/image/upload/q_auto/f_auto/v1777110657/Screenshot_2026-04-25_143827_pslmvy.png",
    tags: ["Landing Page", "Entertainment", "UI/UX"],
    featured: false,
  },
  {
    id: 3,
    title: "Miami Gym",
    subtitle: "Fitness Landing Page",
    description:
      "A high-energy gym landing page with bold typography, class schedules, and conversion-focused design — built to turn visitors into members.",
    url: "https://miami-gym-page.vercel.app/",
    screenshot: "https://res.cloudinary.com/dqqbt4hlx/image/upload/q_auto/f_auto/v1777110584/Screenshot_2026-04-25_143852_d00ld5.png",
    tags: ["Landing Page", "Fitness", "Conversion"],
    featured: false,
  },
];

const tagColors = {
  "Landing Page": "#b026ff",
  "Entertainment": "#ff6b35",
  "UI/UX": "#00d4ff",
  "Events": "#ff6b35",
  "Branding": "#b026ff",
  "Fitness": "#00d4ff",
  "Conversion": "#b026ff",
  "Bookings": "#ff6b35",
  "E-Commerce": "#00d4ff",
  "Web App": "#b026ff",
  "Store": "#ff6b35",
};

const ProjectCard = ({ project, index, isFeatured }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className={`project-card glass-card interactive ${isFeatured ? 'project-card--featured' : ''}`}
      initial={{ y: 60, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Screenshot Preview */}
      <div className="project-preview">
        <img
          src={project.screenshot}
          alt={project.title}
          className="project-screenshot"
          loading="lazy"
          onError={(e) => {
            if (project.fallback && e.target.src !== project.fallback) {
              e.target.src = project.fallback;
            }
          }}
        />
        {/* Hover Overlay */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              key="overlay"
              className="project-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="overlay-btn"
              >
                View Live <ExternalLink size={16} />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
        {/* Featured badge */}
        {isFeatured && (
          <div className="featured-badge">⭐ Featured</div>
        )}
      </div>

      {/* Card Info */}
      <div className="project-info">
        <div className="project-meta">
          <div className="project-tags">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="project-tag"
                style={{ '--tag-color': tagColors[tag] || '#b026ff' }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-description">{project.description}</p>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link"
        >
          View Project <ArrowUpRight size={16} />
        </a>
      </div>

      <div className="card-glow" />
    </motion.div>
  );
};

const CaseStudies = () => {
  const [featured] = useState(projects[0]);
  const rest = projects.slice(1);

  return (
    <section id="projects" className="case-studies section-padding">
      <div className="container">

        {/* Header */}
        <motion.div
          className="cs-header"
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="cs-header-left">
            <span className="badge">Case Studies</span>
            <h2 className="heading-md">
              <ChevronRight className="arrow-icon" size={36} strokeWidth={3} />
              Projects We've Built<br />For Real Clients
            </h2>
          </div>
          <p className="cs-header-desc">
            Real-world web experiences crafted for businesses across industries — from luxury theaters to e-commerce stores.
          </p>
        </motion.div>

        {/* Featured Project */}
        <ProjectCard project={featured} index={0} isFeatured={true} />

        {/* Grid of remaining projects */}
        <div className="projects-grid">
          {rest.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index + 1} isFeatured={false} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default CaseStudies;
