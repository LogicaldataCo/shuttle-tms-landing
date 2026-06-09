import React from 'react';
import { Database, Users, Car, DollarSign, Smartphone, Zap } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Database,
      title: "Real-Time Operations",
      description: "Live dashboard with GPS tracking, driver status, and trip monitoring for complete operational visibility",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Users,
      title: "Driver Management",
      description: "Automated assignments, performance tracking, and mobile access with personalized driver portals",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Car,
      title: "Fleet Tracking",
      description: "Vehicle assignments, maintenance schedules, and utilization analytics for optimal fleet management",
      color: "from-purple-500 to-indigo-500"
    },
    {
      icon: DollarSign,
      title: "Financial Analytics",
      description: "Automated margin calculations, cost tracking, and profitability reports with real-time insights",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: Smartphone,
      title: "Mobile Optimized",
      description: "Native apps for drivers with real-time updates, offline capability, and touch-friendly interfaces",
      color: "from-pink-500 to-rose-500"
    },
    {
      icon: Zap,
      title: "Automated Workflows",
      description: "Smart booking confirmations, status updates, and notification systems that work around the clock",
      color: "from-yellow-500 to-orange-500"
    }
  ];

  return (
    <section id="features" className="features-section">
      <div className="features-container">
        {/* Section Header */}
        <div className="features-header">
          <h2 className="features-title">
            Complete TMS Feature Set
          </h2>
          <p className="features-subtitle">
            Everything you need for professional shuttle operations, built on Notion's powerful platform
          </p>
        </div>

        {/* Features Grid */}
        <div className="features-grid">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="feature-card">
                <div className="feature-card-inner">
                  {/* Icon */}
                  <div className={`feature-icon ${feature.color}`}>
                    <IconComponent size={32} />
                  </div>

                  {/* Content */}
                  <h3 className="feature-title">
                    {feature.title}
                  </h3>

                  <p className="feature-description">
                    {feature.description}
                  </p>

                  {/* Hover indicator */}
                  <div className={`feature-indicator ${feature.color}`}></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Benefits Section */}
        <div className="benefits-stats">
          <div className="benefits-stats-grid">
            {[
              { number: "7", label: "Databases", icon: "🗄️" },
              { number: "99.9%", label: "Uptime", icon: "⚡" },
              { number: "4", label: "Week Setup", icon: "🚀" },
              { number: "24/7", label: "Support", icon: "🛟" }
            ].map((stat, index) => (
              <div key={index} className="benefit-stat-card">
                <div className="benefit-stat-icon">{stat.icon}</div>
                <div className="benefit-stat-number">{stat.number}</div>
                <div className="benefit-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="features-cta">
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            See Full Feature List
          </button>
          <p className="features-cta-description">
            Get detailed specifications and implementation guide
          </p>
        </div>
      </div>
    </section>
  );
};

export default Features;
