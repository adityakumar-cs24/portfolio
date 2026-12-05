import React, { useState } from 'react';
import { Github, Linkedin, Copy, Check, Mail, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../../data/personal';
import { ScrollRevealText } from '../ui/ScrollReveal';
import SpotlightCard from '../ui/SpotlightCard';
import Magnetic from '../ui/Magnetic';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const email = personalInfo.email;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 tracking-tight" style={{ color: 'var(--text-primary)' }}>
            <ScrollRevealText text="Let's build something meaningful." />
          </h2>
          <div className="w-16 h-1 mx-auto" style={{ backgroundColor: 'var(--accent-primary)' }}></div>
        </div>

        <SpotlightCard className="rounded-2xl">
          <div
            className="rounded-2xl border p-6 sm:p-10 text-center"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-secondary)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <p className="text-lg mb-2" style={{ color: 'var(--text-secondary)' }}>
              Open to internships, collaborations, and interesting engineering problems.
            </p>
            <p className="text-sm mb-8" style={{ color: 'var(--text-tertiary)' }}>
              The fastest way to reach me is by email.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-8">
              <Magnetic strength={0.2}>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-[1.02]"
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    color: '#000000',
                  }}
                >
                  <Mail size={18} />
                  Email Me
                  <ArrowUpRight size={16} />
                </a>
              </Magnetic>

              <Magnetic strength={0.2}>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border font-medium transition-all duration-300 hover:scale-[1.02]"
                  style={{
                    backgroundColor: 'var(--bg-tertiary)',
                    borderColor: copied ? 'var(--accent-primary)' : 'var(--border-secondary)',
                    color: copied ? 'var(--accent-primary)' : 'var(--text-primary)',
                  }}
                  aria-label="Copy email address"
                >
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                  {copied ? 'Copied!' : email}
                </button>
              </Magnetic>
            </div>

            <div className="flex flex-wrap gap-3 justify-center items-center">
              <Magnetic strength={0.25}>
                <a
                  href={personalInfo.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border transition-all duration-300 hover:scale-[1.02]"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-secondary)',
                    color: 'var(--text-secondary)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-hover)';
                    e.currentTarget.style.color = 'var(--text-primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-secondary)';
                    e.currentTarget.style.color = 'var(--text-secondary)';
                  }}
                >
                  <Github size={18} />
                  GitHub
                </a>
              </Magnetic>

              <Magnetic strength={0.25}>
                <a
                  href={personalInfo.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border transition-all duration-300 hover:scale-[1.02]"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-secondary)',
                    color: 'var(--text-secondary)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-hover)';
                    e.currentTarget.style.color = 'var(--text-primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-secondary)';
                    e.currentTarget.style.color = 'var(--text-secondary)';
                  }}
                >
                  <Linkedin size={18} />
                  LinkedIn
                </a>
              </Magnetic>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
};

export default Contact;
