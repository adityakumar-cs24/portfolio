import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { Award, Filter } from 'lucide-react';
import { badges, platforms } from '../../data/badges';

const Achievements = () => {
  const [selectedPlatform, setSelectedPlatform] = useState('All');

  const filteredBadges = selectedPlatform === 'All'
    ? badges
    : badges.filter(badge => badge.platform === selectedPlatform);

  return (
    <Motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 }}
      className="rounded-xl border p-6 mb-8"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-primary)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <div>
          <h3 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
            Verified Achievements
          </h3>
          <p className="text-xs mt-1" style={{ color: 'var(--text-tertiary)' }}>
            {filteredBadges.length} verified badge{filteredBadges.length !== 1 ? 's' : ''}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Filter size={16} style={{ color: 'var(--text-secondary)' }} />
          <div className="flex gap-2 flex-wrap">
            {platforms.map((platform) => (
              <button
                key={platform}
                onClick={() => setSelectedPlatform(platform)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200"
                style={{
                  backgroundColor: selectedPlatform === platform ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                  color: selectedPlatform === platform ? '#000000' : 'var(--text-secondary)',
                  border: '1px solid',
                  borderColor: selectedPlatform === platform ? 'var(--accent-primary)' : 'var(--border-secondary)',
                }}
              >
                {platform}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredBadges.map((badge) => (
          <div
            key={badge.id}
            className="rounded-lg border p-4 transition-all duration-200 hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--bg-tertiary)',
              borderColor: 'var(--border-secondary)',
            }}
          >
            <div className="flex items-start gap-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{
                  backgroundColor: 'rgba(167, 139, 250, 0.1)',
                  color: 'var(--accent-primary)',
                  border: '1px solid var(--border-primary)',
                }}
              >
                <Award size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-sm mb-1" style={{ color: 'var(--text-primary)' }}>
                  {badge.name}
                </h4>
                <p className="text-xs mb-1" style={{ color: 'var(--accent-primary)' }}>
                  {badge.platform}
                </p>
                {badge.date && (
                  <p className="text-xs mb-1" style={{ color: 'var(--text-secondary)' }}>
                    {badge.date}
                  </p>
                )}
                <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                  {badge.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Motion.div>
  );
};

export default Achievements;
