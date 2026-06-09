import React from 'react';
import { Truck, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Github, ArrowUp } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    product: [
      { name: 'Features', href: '#features' },
      { name: 'Pricing', href: '#pricing' },
      { name: 'Timeline', href: '#timeline' },
      { name: 'ROI Calculator', href: '#roi' }
    ],
    company: [
      { name: 'About Us', href: '#' },
      { name: 'Contact', href: '#contact' },
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' }
    ],
    resources: [
      { name: 'Documentation', href: '/docs' },
      { name: 'API Reference', href: '/api' },
      { name: 'Support', href: '/support' },
      { name: 'Blog', href: '/blog' }
    ]
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Github, href: '#', label: 'GitHub' }
  ];

  return (
    <footer className="footer-section">
      {/* Background Pattern */}
      <div className="footer-background">
        <div className="footer-bg-orb footer-bg-orb-1"></div>
        <div className="footer-bg-orb footer-bg-orb-2"></div>
      </div>

      <div className="footer-content">
        {/* Main Footer Content */}
        <div className="footer-main">
          <div className="footer-grid">
            {/* Company Info */}
            <div className="footer-company">
              <div className="footer-brand">
                <Truck className="footer-brand-icon" size={32} />
                <span className="footer-brand-name">Shuttle TMS</span>
              </div>
              <p className="footer-description">
                Professional transportation management system built on Notion.
                Save $46,752 in year one while gaining enterprise-grade features.
              </p>

              {/* Contact Info */}
              <div className="footer-contact">
                <div className="footer-contact-item">
                  <Mail size={18} className="footer-contact-icon" />
                  <span>Travelinker99@gmail.com</span>
                </div>
                <div className="footer-contact-item">
                  <Phone size={18} className="footer-contact-icon" />
                  <span>+995597775309</span>
                </div>
                <div className="footer-contact-item">
                  <MapPin size={18} className="footer-contact-icon" />
                  <span>Tbilisi, Georgia</span>
                </div>
              </div>
            </div>

            {/* Footer Links */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="footer-links-group">
                <h3 className="footer-links-title">
                  {category}
                </h3>
                <ul className="footer-links-list">
                  {links.map((link) => (
                    <li key={link.name} className="footer-links-item">
                      <a
                        href={link.href}
                        className="footer-link"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="footer-newsletter">
          <div className="footer-newsletter-container">
            <div className="footer-newsletter-content">
              <h3 className="footer-newsletter-title">Stay Updated</h3>
              <p className="footer-newsletter-description">
                Get the latest updates on TMS features, implementation tips, and industry insights.
              </p>

              <div className="footer-newsletter-form">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="footer-newsletter-input"
                />
                <button className="btn-primary footer-newsletter-button">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-bottom-container">
            <div className="footer-bottom-content">
              {/* Copyright */}
              <div className="footer-copyright">
                © 2025 Shuttle TMS. All rights reserved.
                <span className="footer-copyright-details">
                  Built for Tbilisi shuttle operations • 99.9% uptime • Enterprise-grade security
                </span>
              </div>

              {/* Social Links */}
              <div className="footer-social">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      className="footer-social-link"
                    >
                      <IconComponent size={20} className="footer-social-icon" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="footer-trust">
              <div className="footer-trust-indicators">
                <div className="footer-trust-item">
                  <div className="footer-trust-dot footer-trust-dot--green"></div>
                  <span>99.9% Uptime SLA</span>
                </div>
                <div className="footer-trust-item">
                  <div className="footer-trust-dot footer-trust-dot--blue"></div>
                  <span>SOC 2 Type II Certified</span>
                </div>
                <div className="footer-trust-item">
                  <div className="footer-trust-dot footer-trust-dot--purple"></div>
                  <span>GDPR Compliant</span>
                </div>
                <div className="footer-trust-item">
                  <div className="footer-trust-dot footer-trust-dot--orange"></div>
                  <span>24/7 Support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="back-to-top-btn"
      >
        <ArrowUp size={20} />
      </button>
    </footer>
  );
};

export default Footer;
