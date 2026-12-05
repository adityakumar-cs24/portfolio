import React, { useEffect, useRef } from 'react';

const ScrollProgress = () => {
  const progressRef = useRef(null);

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollPx = window.scrollY || document.documentElement.scrollTop;
      const winHeightPx = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = winHeightPx > 0 ? (scrollPx / winHeightPx) * 100 : 0;
      if (progressRef.current) {
        progressRef.current.style.width = `${Math.min(100, Math.max(0, scrolled))}%`;
      }
    };

    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    window.addEventListener('resize', updateScrollProgress, { passive: true });
    updateScrollProgress();

    return () => {
      window.removeEventListener('scroll', updateScrollProgress);
      window.removeEventListener('resize', updateScrollProgress);
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-[2px] z-[9999] bg-transparent">
      <div
        ref={progressRef}
        className="h-full"
        style={{
          width: '0%',
          backgroundColor: 'var(--accent-primary)',
          boxShadow: '0 0 12px rgba(167, 139, 250, 0.7)',
          willChange: 'width'
        }}
      />
    </div>
  );
};

export default ScrollProgress;
