import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import Magnetic from '../ui/Magnetic';

const navItems = [
  { name: 'Home', href: '#home', type: 'hash' },
  { name: 'About', href: '#about', type: 'hash' },
  { name: 'Skills', href: '#skills', type: 'hash' },
  { name: 'Projects', href: '#projects', type: 'hash' },
  { name: 'Engineering Lab', href: '#engineering-lab', type: 'hash' },
  { name: 'Coding Profiles', href: '#coding-profiles', type: 'hash' },
  { name: 'Certificates', href: '#certificates', type: 'hash' },
  { name: 'Contact', href: '#contact', type: 'hash' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      if (location.pathname !== '/') return;

      const sections = ['home', 'about', 'skills', 'projects', 'engineering-lab', 'coding-profiles', 'certificates', 'contact'];
      const navOffset = 80;
      let current = null;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= navOffset + 20) {
            current = section;
          } else {
            break;
          }
        }
      }
      // Force last section active when at bottom of page
      if (!current || (window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
        current = sections[sections.length - 1];
      }
      if (current) {
        setActiveSection(current);
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const handleNavClick = (e, href, type) => {
    if (type === 'route') {
      setIsMobileMenuOpen(false);
      return;
    }
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/' + href);
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) {
          const navHeight = 64;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - navHeight;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.querySelector(href);
      if (element) {
        const navHeight = 64;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - navHeight;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'backdrop-blur-md border-b' : 'bg-transparent'
      }`}
      style={{
        backgroundColor: isScrolled ? 'var(--nav-scrolled-bg)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        borderColor: isScrolled ? 'var(--border-secondary)' : 'transparent',
        boxSizing: 'border-box'
      }}
    >
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
        <div className="flex items-center h-16 w-full">
          <div className="mr-auto">
            <div>
              <Link
                to="/"
                onClick={(e) => {
                  if (location.pathname === '/') {
                    e.preventDefault();
                    handleNavClick(e, '#home', 'hash');
                  }
                }}
                className="magnetic flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 rounded-md"
                style={{ color: 'var(--text-primary)', outlineColor: 'var(--accent-primary)' }}
                aria-label="Aditya Kumar - Go to home section"
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-semibold"
                  style={{
                    backgroundColor: 'rgba(167, 139, 250, 0.1)',
                    color: 'var(--accent-primary)',
                    border: '1px solid var(--border-primary)'
                  }}
                  aria-hidden="true"
                >
                  AK
                </div>
                <span className="text-lg font-semibold hidden sm:block">Aditya Kumar</span>
              </Link>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-6">
              {navItems.map((item) => {
                if (item.type === 'route') {
                  const isActive = location.pathname === item.href;
                  return (
                    <div>
                      <Link
                        to={item.href}
                        className="magnetic text-sm transition-all duration-200 relative py-1 px-1"
                        style={{ color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)' }}
                        onMouseEnter={(e) => {
                          if (!isActive) e.currentTarget.style.color = 'var(--text-primary)';
                        }}
                        onMouseLeave={(e) => {
                          if (!isActive) e.currentTarget.style.color = 'var(--text-secondary)';
                        }}
                      >
                        {item.name}
                        {isActive && (
                          <span
                            className="absolute bottom-0 left-0 w-full h-0.5"
                            style={{ backgroundColor: 'var(--accent-primary)' }}
                          />
                        )}
                      </Link>
                    </div>
                  );
                }
                const section = item.href.substring(1);
                const isActive = location.pathname === '/' && activeSection === section;
                return (
                  <div>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href, item.type)}
                      className="magnetic text-sm transition-all duration-200 relative py-1 px-1"
                      style={{ color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)' }}
                      onMouseEnter={(e) => {
                        if (!isActive) e.currentTarget.style.color = 'var(--text-primary)';
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive) e.currentTarget.style.color = 'var(--text-secondary)';
                      }}
                    >
                      {item.name}
                      {isActive && (
                        <span
                          className="absolute bottom-0 left-0 w-full h-0.5"
                          style={{ backgroundColor: 'var(--accent-primary)' }}
                        />
                      )}
                    </a>
                  </div>
                );
              })}
              <div>
                <ThemeToggle />
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <div>
              <ThemeToggle />
            </div>
            <div>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="magnetic p-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ color: 'var(--text-primary)', outlineColor: 'var(--accent-primary)' }}
                aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-menu"
                type="button"
              >
                {isMobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden border-t w-full"
          style={{
            backgroundColor: 'var(--nav-mobile-bg)',
            backdropFilter: 'blur(12px)',
            borderColor: 'var(--border-secondary)',
            boxSizing: 'border-box'
          }}
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => {
              if (item.type === 'route') {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-3 py-2 text-base transition-colors duration-200 rounded-lg"
                    style={{
                      color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                      backgroundColor: isActive ? 'var(--nav-active-bg)' : 'transparent'
                    }}
                  >
                    {item.name}
                  </Link>
                );
              }
              const section = item.href.substring(1);
              const isActive = location.pathname === '/' && activeSection === section;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href, item.type)}
                  className="block px-3 py-2 text-base transition-colors duration-200 rounded-lg"
                  style={{
                    color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    backgroundColor: isActive ? 'var(--nav-active-bg)' : 'transparent'
                  }}
                >
                  {item.name}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
