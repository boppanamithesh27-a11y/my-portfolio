import React, { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail, Menu, Phone, X } from "lucide-react";
import "./App.css";

const navItems = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Contact", "#contact"]
];

export default function App() {
  const heroRef = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const scroll = useRef(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    scroll.current = value;
  });

  const handlePointerMove = (event) => {
    pointer.current = {
      x: (event.clientX / window.innerWidth) * 2 - 1,
      y: -(event.clientY / window.innerHeight) * 2 + 1
    };
  };

  const resetPointer = () => {
    pointer.current = { x: 0, y: 0 };
  };

  return (
    <main>
      <section
        className="hero"
        id="home"
        ref={heroRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
      >
        <div className="hero-background" />
        <header className="navbar">
          <a className="logo" href="#home" aria-label="Mithesh Boppana home">MB<span>.</span></a>
          <nav className="nav-links" aria-label="Main navigation">
            {navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <a className="nav-contact" href="#contact">Let's Connect <ArrowUpRight size={16} /></a>
          <button className="mobile-menu" onClick={() => setMenuOpen((v) => !v)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </header>

        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </nav>
        )}

        <motion.div
          className="portrait-container"
          initial={{ opacity: 0, scale: 0.92, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: "easeOut" }}
        >
          <img src="/images/profile.png" alt="Mithesh Boppana" />
        </motion.div>

        <div className="hero-content">
          <motion.div className="hero-tag" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="status-dot" />
            TECHNOLOGY ENTREPRENEUR &amp; FOUNDER
          </motion.div>
          <motion.div className="hero-title" initial={{ opacity: 0, x: -35 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.15 }}>
            <h1>MITHESH<br /><span>BOPPANA.</span></h1>
          </motion.div>
          <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.45 }}>
            Building innovative technology.<br />
            Creating meaningful digital experiences.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}>
            <a href="#projects" className="primary-button">Explore My Work <ArrowUpRight size={18} /></a>
            <a href="/resume.pdf" download="Mithesh-Boppana-Resume.pdf" className="secondary-button">Download Resume <Download size={17} /></a>
          </motion.div>
        </div>

        <div className="hero-side-label" aria-hidden="true">
          <span>INNOVATION</span><span className="side-line" /><span>TECHNOLOGY</span>
        </div>
        <div className="hero-footer">
          <span>© 2026 MITHESH BOPPANA</span>
          <a href="#about" className="scroll-indicator">SCROLL TO EXPLORE <ArrowDown size={15} /></a>
          <span>BASED IN INDIA</span>
        </div>
        <div className="hero-glow" />
      </section>

      <section className="content-section" id="about">
        <span className="section-label">01 / ABOUT</span>
        <h2>Technology with <span>purpose.</span></h2>
        <p>I'm Mithesh Boppana, a motivated Electronics &amp; Communication Engineering diploma student with skills in presentation, public speaking, research and generative AI. I enjoy creating meaningful digital experiences and exploring technology that solves real-world problems.</p>
        <div className="about-details">
          <div><span>EDUCATION</span><strong>Diploma in Electronics &amp; Communication Engineering</strong></div>
          <div><span>COLLEGE</span><strong>St. Ann's College of Engineering &amp; Technology</strong></div>
          <div><span>LOCATION</span><strong>Chinnaganjam, Andhra Pradesh, India</strong></div>
        </div>
      </section>

      <section className="content-section alternate" id="projects">
        <span className="section-label">02 / SELECTED WORK</span>
        <h2>Ideas into <span>reality.</span></h2>
        <div className="project-grid">
          <article className="project-card">
            <div className="project-card-brand">
              <img src="/images/panivedhika.png" alt="" />
              <span>01 / STARTUP INITIATIVE</span>
            </div>
            <h3>Panivedhika</h3>
            <p>An early-stage agriculture platform initiative connecting farmers, workers, services and opportunities.</p>
            <a href="/startup-panivedhika.html">Explore Startup <ArrowUpRight size={16} /></a>
          </article>
          <article className="project-card">
            <span>02 / AI PRODUCT</span>
            <h3>Questopia</h3>
            <p>An interactive digital experience built to explore and learn through engaging questions and challenges.</p>
            <a href="https://questopia-code.lovable.app/" target="_blank" rel="noreferrer">Visit Project <ArrowUpRight size={16} /></a>
          </article>
          <article className="project-card">
            <span>03 / AI PRODUCT</span>
            <h3>Lumen Brain AI</h3>
            <p>An AI-powered experience designed to support ideas, exploration and intelligent interactions.</p>
            <a href="https://lumen-brain-ai-38.lovable.app/" target="_blank" rel="noreferrer">Visit Project <ArrowUpRight size={16} /></a>
          </article>
        </div>
      </section>

      <section className="content-section contact-section" id="contact">
        <span className="section-label">03 / CONTACT</span>
        <h2>Let's build something <span>meaningful.</span></h2>
        <p>Have an idea, project or opportunity? I'd be happy to connect.</p>
        <div className="contact-links">
          <a href="mailto:mitheshboppana988@gmail.com" className="primary-button"><Mail size={18} /> Email Me</a>
          <a href="tel:+919347612872" className="secondary-button"><Phone size={17} /> +91 9347612872</a>
          <a href="https://www.linkedin.com/in/boppana-mithesh-0603803b9" target="_blank" rel="noreferrer" className="secondary-button"><Linkedin size={17} /> LinkedIn</a>
          <a href="https://github.com/boppanamithesh27-a11y" target="_blank" rel="noreferrer" className="secondary-button"><Github size={17} /> GitHub</a>
        </div>
      </section>
    </main>
  );
}