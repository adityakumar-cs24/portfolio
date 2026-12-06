import React from 'react';
import SectionHeading from '../ui/SectionHeading';
import { Database, Zap, Network, Shield, Clock, GitBranch } from 'lucide-react';
import { ScrollRevealText } from '../ui/ScrollReveal';

const engineeringConcepts = [
  {
    icon: <Database size={24} />,
    title: "Database Transactions",
    description: "Exploring ACID properties and transaction management"
  },
  {
    icon: <Zap size={24} />,
    title: "Concurrency Control",
    description: "Handling concurrent operations and race conditions"
  },
  {
    icon: <Network size={24} />,
    title: "Distributed Systems",
    description: "Building scalable and fault-tolerant distributed architectures"
  },
  {
    icon: <Shield size={24} />,
    title: "Idempotency & Rate Limiting",
    description: "Ensuring reliable and secure API operations"
  },
  {
    icon: <Clock size={24} />,
    title: "Message Queues & Redis",
    description: "Asynchronous processing and caching strategies"
  },
  {
    icon: <GitBranch size={24} />,
    title: "CRDTs & Data Consistency",
    description: "Conflict resolution in distributed collaborative systems"
  }
];

const EngineeringLab = () => {
  return (
    <section id="engineering-lab" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 tracking-tight" style={{ color: 'var(--text-primary)' }}>
            <ScrollRevealText text="Engineering Lab" />
          </h2>
          <div className="w-16 h-1 mb-4" style={{ backgroundColor: 'var(--accent-primary)' }}></div>
          <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
            Exploring engineering concepts beyond ordinary CRUD development
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {engineeringConcepts.map((concept, index) => (
            <div
              key={index}
              className="rounded-xl border p-6 transition-all duration-300 hover:-translate-y-1"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-secondary)',
                boxShadow: 'var(--shadow-sm)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-primary)';
                e.currentTarget.style.backgroundColor = 'var(--bg-card-hover)';
                e.currentTarget.style.boxShadow = 'var(--shadow-md)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-secondary)';
                e.currentTarget.style.backgroundColor = 'var(--bg-card)';
                e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
              }}
            >
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                style={{
                  backgroundColor: 'rgba(167, 139, 250, 0.1)',
                  color: 'var(--accent-primary)',
                  border: '1px solid var(--border-primary)'
                }}
              >
                {concept.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                {concept.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {concept.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
            Actively learning and implementing these concepts through practical projects
          </p>
        </div>
      </div>
    </section>
  );
};

export default EngineeringLab;
