import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-lg border transition-all duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-secondary)',
        color: 'var(--text-primary)',
        outlineColor: 'var(--accent-primary)'
      }}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode. Current theme: ${theme} mode`}
      type="button"
    >
      {theme === 'dark' ? (
        <Sun size={18} aria-hidden="true" />
      ) : (
        <Moon size={18} aria-hidden="true" />
      )}
    </button>
  );
};

export default ThemeToggle;
