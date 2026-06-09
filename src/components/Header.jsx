import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Settings } from 'lucide-react';
import { useDarkMode, useRouter } from '../context';

const Header = () => {
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const { navigate } = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { label: 'Features', id: 'features' },
    { label: 'Pricing', id: 'pricing' },
    { label: 'Timeline', id: 'timeline' },
    { label: 'Contact', id: 'contact' }
  ];

  return (
    <header className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
      <nav className="header-nav">
        <div className="header-container">
          <div className="header-content">
            {/* Logo */}
            <div className="header-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <span className="header-logo-icon">🚚</span>
              <span className="header-logo-text">Shuttle TMS</span>
            </div>

            {/* Desktop Navigation */}
            <div className="header-nav-desktop">
              <div className="header-nav-links">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="header-nav-link"
                  >
                    {item.label}
                  </button>
                ))}

                {/* Project Architect Link */}
                <button
                  onClick={() => navigate('architect')}
                  className="header-nav-link header-architect-link"
                  title="Project Architect - System Management"
                >
                  <Settings size={16} className="inline mr-1" />
                  Architect
                </button>
              </div>

              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className="header-dark-toggle"
                aria-label="Toggle dark mode"
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              <button
                onClick={() => scrollToSection('contact')}
                className="btn-primary header-cta-button"
              >
                Get Started
              </button>

              {/* Book Now CTA */}
              <button
                onClick={() => navigate('booking')}
                className="btn-book-now"
              >
                Book Now
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="header-mobile-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          <div className={`header-mobile-menu ${isMobileMenuOpen ? 'header-mobile-menu--open' : ''}`}>
            <div className="header-mobile-links">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="header-mobile-link"
                >
                  {item.label}
                </button>
              ))}

              {/* Mobile Project Architect Link */}
              <button
                onClick={() => {
                  navigate('architect');
                  setIsMobileMenuOpen(false);
                }}
                className="header-mobile-link header-mobile-architect-link"
              >
                <Settings size={18} />
                <span>Project Architect</span>
              </button>

              {/* Mobile Book Now */}
              <button
                onClick={() => {
                  navigate('booking');
                  setIsMobileMenuOpen(false);
                }}
                className="btn-book-now-mobile"
              >
                Book Now
              </button>

              {/* Mobile Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className="header-mobile-dark-toggle"
              >
                {isDarkMode ? (
                  <>
                    <Sun size={18} />
                    <span>Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon size={18} />
                    <span>Dark Mode</span>
                  </>
                )}
              </button>

              <button
                onClick={() => scrollToSection('contact')}
                className="btn-primary header-mobile-cta"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      <style>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: transparent;
          transition: all 0.3s ease;
        }

        .header--scrolled {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
        }

        .header-nav {
          padding: 1rem 2rem;
          transition: padding 0.3s ease;
        }

        .header--scrolled .header-nav {
          padding: 0.75rem 2rem;
        }

        .header-container {
          max-width: 1400px;
          margin: 0 auto;
        }

        .header-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .header-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          transition: transform 0.2s;
        }

        .header-logo:hover {
          transform: scale(1.02);
        }

        .header-logo-icon {
          font-size: 1.75rem;
        }

        .header-logo-text {
          font-size: 1.5rem;
          font-weight: 700;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .header-nav-desktop {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .header-nav-links {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .header-nav-link {
          padding: 0.5rem 1rem;
          background: transparent;
          border: none;
          color: #374151;
          font-weight: 500;
          cursor: pointer;
          border-radius: 6px;
          transition: all 0.2s;
        }

        .header-nav-link:hover {
          background: rgba(59, 130, 246, 0.1);
          color: #3b82f6;
        }

        .header-architect-link {
          display: flex;
          align-items: center;
          gap: 0.375rem;
          color: #6366f1;
        }

        .header-dark-toggle {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: transparent;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          cursor: pointer;
          color: #374151;
          transition: all 0.2s;
        }

        .header-dark-toggle:hover {
          background: #f3f4f6;
          border-color: #d1d5db;
        }

        .btn-primary {
          background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
          color: white;
          padding: 0.625rem 1.25rem;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          border: none;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
        }

        .btn-book-now {
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          color: white;
          padding: 0.625rem 1.25rem;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          border: none;
        }

        .btn-book-now:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.4);
        }

        .btn-book-now-mobile {
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          border: none;
          width: 100%;
          margin: 0.5rem 0;
        }

        .btn-book-now-mobile:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.4);
        }

        .header-mobile-toggle {
          display: none;
          background: transparent;
          border: none;
          cursor: pointer;
          color: #374151;
        }

        .header-mobile-menu {
          display: none;
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: white;
          padding: 1rem;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          border-top: 1px solid #e5e7eb;
        }

        .header-mobile-menu--open {
          display: block;
        }

        .header-mobile-links {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .header-mobile-link {
          padding: 0.75rem 1rem;
          background: transparent;
          border: none;
          color: #374151;
          font-weight: 500;
          cursor: pointer;
          border-radius: 8px;
          text-align: left;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .header-mobile-link:hover {
          background: rgba(59, 130, 246, 0.1);
          color: #3b82f6;
        }

        .header-mobile-architect-link {
          color: #6366f1;
        }

        .header-mobile-dark-toggle {
          padding: 0.75rem 1rem;
          background: transparent;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          color: #374151;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          transition: all 0.2s;
          margin: 0.5rem 0;
        }

        .header-mobile-dark-toggle:hover {
          background: #f3f4f6;
        }

        .header-mobile-cta {
          margin-top: 0.5rem;
          width: 100%;
          text-align: center;
        }

        @media (max-width: 1024px) {
          .header-nav-desktop {
            display: none;
          }

          .header-mobile-toggle {
            display: block;
          }
        }

        @media (max-width: 640px) {
          .header-nav {
            padding: 0.75rem 1rem;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
