import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const InteractiveOrbs = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 150, mass: 0.5 };
  const springConfig2 = { damping: 40, stiffness: 100, mass: 0.8 };

  const x1 = useSpring(mouseX, springConfig);
  const y1 = useSpring(mouseY, springConfig);
  const x2 = useSpring(mouseX, springConfig2);
  const y2 = useSpring(mouseY, springConfig2);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Check conditions
  if (typeof window !== 'undefined') {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return null;
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return null;
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full blur-[140px] opacity-20"
        style={{
          x: x1,
          y: y1,
          translateX: '-50%',
          translateY: '-50%',
          background:
            'radial-gradient(circle, rgba(167, 139, 250, 0.5) 0%, rgba(167, 139, 250, 0.2) 40%, transparent 70%)',
        }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full blur-[120px] opacity-15"
        style={{
          x: x2,
          y: y2,
          translateX: '-30%',
          translateY: '-30%',
          background:
            'radial-gradient(circle, rgba(196, 181, 253, 0.4) 0%, rgba(196, 181, 253, 0.15) 40%, transparent 70%)',
        }}
      />
    </div>
  );
};

export default InteractiveOrbs;
