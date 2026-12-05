import React from 'react';
import { Github, Code } from 'lucide-react';
import { projects } from '../../data/projects';
import RevealOnScroll from '../RevealOnScroll';
import TiltCard from '../ui/TiltCard';
import SpotlightCard from '../ui/SpotlightCard';
import { ScrollRevealText } from '../ui/ScrollReveal';

const Projects = () => {
  const isTouchDevice = typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0);
  const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <RevealOnScroll>
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 tracking-tight" style={{ color: 'var(--text-primary)' }}>
            <ScrollRevealText text="Featured Projects" />
          </h2>
          <div className="w-16 h-1" style={{ backgroundColor: 'var(--accent-primary)' }}></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" style={{ perspective: '1000px' }}>
          {projects.map((project) => {
            const CardWrapper = (isTouchDevice || prefersReducedMotion) ? 'div' : TiltCard;
            const wrapperProps = (isTouchDevice || prefersReducedMotion)
              ? {
                  className: "rounded-xl border p-6 transition-all duration-300 hover:-translate-y-1",
                  style: {
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-primary)',
                    boxShadow: 'var(--shadow-md)'
                  },
                  onMouseEnter: (e) => {
                    e.currentTarget.style.borderColor = 'var(--border-hover)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-glow)';
                  },
                  onMouseLeave: (e) => {
                    e.currentTarget.style.borderColor = 'var(--border-primary)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                  }
                }
              : { tiltStrength: 8, className: "" };

            return (
              <CardWrapper key={project.id} {...wrapperProps}>
                <SpotlightCard className="rounded-xl h-full">
                  <div
                    className="rounded-xl border p-6 h-full transition-all duration-300"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      borderColor: 'var(--border-primary)',
                      boxShadow: 'var(--shadow-md)'
                    }}
                    onMouseEnter={(e) => {
                      if (isTouchDevice || prefersReducedMotion) return;
                      e.currentTarget.style.borderColor = 'var(--border-hover)';
                      e.currentTarget.style.boxShadow = 'var(--shadow-glow)';
                    }}
                    onMouseLeave={(e) => {
                      if (isTouchDevice || prefersReducedMotion) return;
                      e.currentTarget.style.borderColor = 'var(--border-primary)';
                      e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                    }}
                  >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span
                    className="text-xs px-2 py-1 rounded-full"
                    style={{
                      backgroundColor: 'rgba(167, 139, 250, 0.1)',
                      color: 'var(--accent-primary)',
                      border: '1px solid var(--border-primary)'
                    }}
                  >
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold mt-2 mb-2" style={{ color: 'var(--text-primary)' }}>
                    {project.name}
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                    {project.status}
                  </p>
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg transition-colors duration-200"
                  style={{ color: 'var(--text-secondary)' }}
                  onMouseEnter={(e) => {
                    e.target.style.color = 'var(--accent-primary)';
                    e.target.style.backgroundColor = 'var(--bg-tertiary)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = 'var(--text-secondary)';
                    e.target.style.backgroundColor = 'transparent';
                  }}
                  aria-label="View source code"
                >
                  <Github size={20} />
                </a>
              </div>

              <p className="mb-4 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {project.description}
              </p>

              <div className="mb-4">
                <h4 className="text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                  Key Engineering Highlights
                </h4>
                <ul className="space-y-1">
                  {project.highlights.slice(0, 5).map((highlight, index) => (
                    <li key={index} className="text-sm flex items-start">
                      <span className="mr-2" style={{ color: 'var(--accent-primary)' }}>•</span>
                      <span style={{ color: 'var(--text-secondary)' }}>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-4">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="text-xs px-2 py-1 rounded-md"
                      style={{
                        backgroundColor: 'var(--bg-tertiary)',
                        color: 'var(--text-secondary)',
                        border: '1px solid var(--border-secondary)'
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium transition-colors duration-200"
                style={{ color: 'var(--accent-primary)' }}
                onMouseEnter={(e) => {
                  e.target.style.color = 'var(--accent-hover)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = 'var(--accent-primary)';
                }}
              >
                <Code size={16} />
                View Source
              </a>
                  </div>
                </SpotlightCard>
              </CardWrapper>
            );
          })}
        </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default Projects;
