import React from 'react';
import RevealOnScroll from '../RevealOnScroll';
import ScrollReveal, { ScrollRevealText } from '../ui/ScrollReveal';

const About = () => {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <RevealOnScroll>
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 tracking-tight" style={{ color: 'var(--text-primary)' }}>
            <ScrollRevealText text="About Me" />
          </h2>
          <div className="w-16 h-1" style={{ backgroundColor: 'var(--accent-primary)' }}></div>
        </div>

        <div className="space-y-6">
          <ScrollReveal>
            <p className="text-lg sm:text-xl leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              I'm a Computer Science undergraduate focused on understanding how real-world software systems work.
              My interests span backend development, problem-solving, data structures and algorithms, database systems, and distributed systems.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              I enjoy learning software engineering fundamentals and building practical projects that demonstrate technical depth.
              Through implementation, I explore concepts like <span style={{ color: 'var(--accent-primary)' }}>concurrency control</span>,{' '}
              <span style={{ color: 'var(--accent-primary)' }}>transactions</span>,{' '}
              <span style={{ color: 'var(--accent-primary)' }}>caching</span>, and{' '}
              <span style={{ color: 'var(--accent-primary)' }}>distributed coordination</span>.
            </p>
          </ScrollReveal>
        </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default About;
