import React, { useState, useEffect } from 'react';

const Counter = ({ end, duration = 2000, suffix = '' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime;
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [end, duration]);

  return (
    <div className="text-center">
      <div style={{
        fontSize: 'clamp(2.5rem, 5vw, 3rem)',
        fontWeight: 'bold',
        color: '#ffd700',
        marginBottom: '0.5rem'
      }}>
        {count.toLocaleString()}{suffix}
      </div>
      <div style={{fontSize: '0.875rem', opacity: '0.8'}}>Tasks Complete</div>
    </div>
  );
};

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const fullText = 'Professional Shuttle TMS for $104/month';

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);

    return () => clearInterval(timer);
  }, []);

  const stats = [
    {
      number: 7,
      label: 'Databases',
      icon: '✅'
    },
    {
      number: 22,
      label: 'Tasks Complete',
      suffix: '/22',
      icon: '📈'
    },
    {
      number: 50000,
      label: 'Savings vs Custom',
      suffix: '+',
      icon: '💰'
    },
    {
      number: 4,
      label: 'Week Implementation',
      icon: '⚡'
    }
  ];

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-section">
      {/* Animated Background */}
      <div className="hero-background">
        <div className="hero-orb hero-orb-1"></div>
        <div className="hero-orb hero-orb-2"></div>
        <div className="hero-orb hero-orb-3"></div>
      </div>

      <div className="hero-content">
        <div style={{maxWidth: '900px', margin: '0 auto'}}>
          <h1 className="hero-title">
            {displayText}
            <span className="cursor">|</span>
          </h1>

          <p className="hero-subtitle">
            Complete transportation management system with real-time tracking,
            automated operations, and enterprise-grade features - all built on Notion
          </p>
        </div>

        {/* Statistics Grid */}
        <div className="hero-stats">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-number">
                {stat.number.toLocaleString()}{stat.suffix}
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hero-buttons">
          <button
            onClick={() => scrollToSection('contact')}
            className="btn-primary"
            style={{fontSize: '1.25rem', padding: '1rem 2.5rem'}}
          >
            Get Started Today
          </button>

          <button
            onClick={() => scrollToSection('features')}
            className="btn-secondary"
            style={{fontSize: '1.25rem', padding: '1rem 2.5rem'}}
          >
            Learn More
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator">
          <div className="scroll-mouse">
            <div className="scroll-wheel"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
