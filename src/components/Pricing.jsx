import React, { useState } from 'react';
import { Check, X } from 'lucide-react';

const Pricing = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const traditionalFeatures = [
    "Custom software development ($50K+)",
    "Server hosting & maintenance",
    "Mobile app development",
    "Annual maintenance fees",
    "Integration costs",
    "Training & support"
  ];

  const notionFeatures = [
    "Notion Plus: $8/user/month",
    "Professional setup: $2,000-4,000",
    "Complete enterprise features",
    "Mobile apps included",
    "99.9% uptime guaranteed",
    "Automatic updates & backups"
  ];

  return (
    <section id="pricing" className="pricing-section">
      <div className="pricing-container">
        {/* Section Header */}
        <div className="pricing-header">
          <h2 className="pricing-title">
            Cost Comparison: Traditional vs.{' '}
            <span className="pricing-highlight">Notion TMS</span>
          </h2>
          <p className="pricing-subtitle">
            Compare the total cost of ownership for shuttle dispatch management systems
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="pricing-grid">
          {/* Traditional TMS Card */}
          <div
            className={`pricing-card pricing-card--traditional ${
              hoveredCard === 'traditional' ? 'pricing-card--hovered' : ''
            }`}
            onMouseEnter={() => setHoveredCard('traditional')}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div className="pricing-card-header">
              <h3 className="pricing-card-title">Traditional TMS</h3>
              <div className="pricing-card-price">
                <span className="price-amount">$50,000+</span>
                <span className="price-period">First year total cost</span>
              </div>
            </div>

            <div className="pricing-card-features">
              <ul className="feature-list">
                {traditionalFeatures.map((feature, index) => (
                  <li key={index} className="feature-item feature-item--negative">
                    <X size={20} className="feature-icon" />
                    <span className="feature-text">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pricing-card-badge pricing-card-badge--negative">
              ❌ Not Recommended
            </div>
          </div>

          {/* Notion TMS Card */}
          <div
            className={`pricing-card pricing-card--notion pricing-card--recommended ${
              hoveredCard === 'notion' ? 'pricing-card--hovered' : ''
            }`}
            onMouseEnter={() => setHoveredCard('notion')}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div className="pricing-card-header">
              <h3 className="pricing-card-title">
                🚀 Notion TMS
                <span className="pricing-recommended">(RECOMMENDED)</span>
              </h3>
              <div className="pricing-card-price">
                <span className="price-amount">$3,248</span>
                <span className="price-period">First year total cost</span>
              </div>
            </div>

            <div className="pricing-card-features">
              <ul className="feature-list">
                {notionFeatures.map((feature, index) => (
                  <li key={index} className="feature-item feature-item--positive">
                    <Check size={20} className="feature-icon" />
                    <span className="feature-text">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pricing-card-badge pricing-card-badge--positive">
              ⭐ Best Choice
            </div>
          </div>
        </div>

        {/* Savings Highlight */}
        <div className="savings-highlight">
          <div className="savings-card">
            <h3 className="savings-title">
              💰 Save $46,752 in Year 1
            </h3>
            <p className="savings-description">
              That's a 93% cost reduction while getting superior functionality
            </p>
            <div className="savings-stats">
              <div className="stat-item">
                <strong>93%</strong> Cost Savings
              </div>
              <div className="stat-item">
                <strong>4 Weeks</strong> Implementation
              </div>
              <div className="stat-item">
                <strong>99.9%</strong> Uptime
              </div>
            </div>
          </div>
        </div>

        {/* Additional Benefits */}
        <div className="benefits-grid">
          {[
            {
              icon: "⚡",
              title: "Fast Implementation",
              description: "Go from planning to production in just 4 weeks"
            },
            {
              icon: "🔒",
              title: "Enterprise Security",
              description: "Bank-level security with Notion's infrastructure"
            },
            {
              icon: "📱",
              title: "Mobile Ready",
              description: "Works perfectly on all devices and platforms"
            }
          ].map((benefit, index) => (
            <div key={index} className="benefit-card">
              <div className="benefit-icon">{benefit.icon}</div>
              <h4 className="benefit-title">{benefit.title}</h4>
              <p className="benefit-description">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
