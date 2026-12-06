import React from 'react';

const SectionHeading = ({ children }) => {
  return (
    <div className="mb-8">
      <h2
        className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight"
        style={{ color: 'var(--text-primary)' }}
      >
        {children}
      </h2>
      <div
        className="mt-3 h-1 w-[120px] rounded-full"
        style={{ backgroundColor: 'var(--accent-primary)' }}
      />
    </div>
  );
};

export default SectionHeading;
