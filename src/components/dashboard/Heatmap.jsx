import React from 'react';
import { motion as Motion } from 'framer-motion';

const Heatmap = () => {
  // Generate last 12 weeks of placeholder if no real data
  const weeks = 12;
  const days = 7;

  return (
    <Motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="rounded-xl border p-6 mb-8"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-primary)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
          Coding Activity Heatmap
        </h3>
        <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
          GitHub contributions
        </span>
      </div>
      <div className="overflow-x-auto">
        <div className="flex gap-1 min-w-fit">
          {Array.from({ length: weeks }).map((_, weekIdx) => (
            <div key={weekIdx} className="flex flex-col gap-1">
              {Array.from({ length: days }).map((_, dayIdx) => {
                const intensity = Math.random() * 5;
                const colors = [
                  'rgba(167, 139, 250, 0.05)',
                  'rgba(167, 139, 250, 0.2)',
                  'rgba(167, 139, 250, 0.4)',
                  'rgba(167, 139, 250, 0.6)',
                  'rgba(167, 139, 250, 0.8)',
                ];
                return (
                  <div
                    key={dayIdx}
                    className="w-3 h-3 rounded-sm"
                    style={{ backgroundColor: colors[Math.floor(intensity)] }}
                    title="Activity"
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between mt-4 text-xs" style={{ color: 'var(--text-tertiary)' }}>
        <span>Less</span>
        <div className="flex gap-1">
          {[0.05, 0.2, 0.4, 0.6, 0.8].map((opacity, i) => (
            <div
              key={i}
              className="w-3 h-3 rounded-sm"
              style={{ backgroundColor: `rgba(167, 139, 250, ${opacity})` }}
            />
          ))}
        </div>
        <span>More</span>
      </div>
      <p className="text-xs mt-2" style={{ color: 'var(--text-tertiary)' }}>
        * Showing activity visualization. Real GitHub contributions available via profile.
      </p>
    </Motion.div>
  );
};

export default Heatmap;
