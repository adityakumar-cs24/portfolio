import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Download, ArrowDown } from 'lucide-react';
import { personalInfo } from '../../data/personal';
import Magnetic from '../ui/Magnetic';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [loopIndex, setLoopIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = ['Backend Engineer', 'Problem Solver', 'Software Developer'];

  useEffect(() => {
    const current = loopIndex % roles.length;
    const fullText = roles[current];
    let timeout;

    if (!isDeleting && displayText === fullText) {
      timeout = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && displayText === '') {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setLoopIndex((prev) => prev + 1);
      }, 300);
    } else {
      const speed = isDeleting ? 50 : 80;
      timeout = setTimeout(() => {
        if (!isDeleting) {
          setDisplayText(fullText.slice(0, displayText.length + 1));
        } else {
          setDisplayText(fullText.slice(0, displayText.length - 1));
        }
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, loopIndex]);

  const handleScrollToProjects = (e) => {
    e.preventDefault();
    const element = document.querySelector('#projects');
    if (element) {
      const navHeight = 64;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute inset-0 opacity-30">
        <div
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full blur-3xl"
          style={{ backgroundColor: 'rgba(167, 139, 250, 0.1)' }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl"
          style={{ backgroundColor: 'rgba(167, 139, 250, 0.05)' }}
        />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-8"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight">
            <span style={{ color: 'var(--text-primary)' }}>Hi, I'm Aditya Kumar</span>
            <br />
            <span style={{ color: 'var(--text-secondary)' }}>I'm a </span>
            <span
              className="relative inline-block"
              style={{ color: 'var(--accent-primary)' }}
            >
              <span>{displayText}</span>
              <span className="absolute -right-1 top-0 h-full w-[2px] animate-pulse" style={{ backgroundColor: 'var(--accent-primary)' }}></span>
            </span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl mb-6 leading-relaxed max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Computer Science undergraduate passionate about backend engineering, data structures, and building reliable software systems.
          </p>

          <p className="text-base sm:text-lg mb-8" style={{ color: 'var(--text-tertiary)' }}>
            {personalInfo.title}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
        >
          <Magnetic strength={0.4}>
            <button
              onClick={handleScrollToProjects}
              className="magnetic px-8 py-3 rounded-lg font-medium transition-all duration-300 hover:shadow-lg flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: '#000000',
                boxShadow: 'var(--shadow-glow)',
                outlineColor: 'var(--accent-primary)'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = 'var(--accent-hover)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'var(--accent-primary)';
              }}
              type="button"
            >
              View Projects
              <ArrowDown size={18} aria-hidden="true" />
            </button>
          </Magnetic>

          <Magnetic strength={0.3}>
            <button
              disabled
              className="magnetic px-8 py-3 rounded-lg font-medium border flex items-center gap-2 opacity-40 cursor-not-allowed"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-secondary)',
                color: 'var(--text-tertiary)'
              }}
              aria-disabled="true"
              title="Resume coming soon"
            >
              <Download size={18} />
              Download Resume
            </button>
          </Magnetic>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="flex items-center justify-center gap-6"
        >
          <Magnetic strength={0.5}>
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic p-3 rounded-lg transition-colors duration-300 inline-flex"
              style={{ color: 'var(--text-secondary)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--accent-primary)';
                e.currentTarget.style.backgroundColor = 'var(--bg-card)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-secondary)';
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
              aria-label="GitHub"
            >
              <Github size={24} />
            </a>
          </Magnetic>
          <Magnetic strength={0.5}>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic p-3 rounded-lg transition-colors duration-300 inline-flex"
              style={{ color: 'var(--text-secondary)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--accent-primary)';
                e.currentTarget.style.backgroundColor = 'var(--bg-card)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-secondary)';
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
          </Magnetic>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
