import React, { useState } from 'react';
import { Mail, Phone, Building, Users, Calendar, MessageSquare, Send, CheckCircle, AlertCircle } from 'lucide-react';

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    fleetSize: '',
    timeline: '',
    message: ''
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (formData.phone && !/^[+]?[1-9][\d]{0,15}$/.test(formData.phone.replace(/[\s\-()]/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (formData.message.length > 500) {
      newErrors.message = 'Message must be less than 500 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setIsSubmitting(false);

    // Reset after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        fleetSize: '',
        timeline: '',
        message: ''
      });
    }, 3000);
  };

  const formFields = [
    {
      name: 'name',
      label: 'Full Name',
      type: 'text',
      placeholder: 'John Doe',
      icon: Users,
      required: true
    },
    {
      name: 'company',
      label: 'Company Name',
      type: 'text',
      placeholder: 'Your Company Ltd.',
      icon: Building,
      required: false
    },
    {
      name: 'email',
      label: 'Email Address',
      type: 'email',
      placeholder: 'john@company.com',
      icon: Mail,
      required: true
    },
    {
      name: 'phone',
      label: 'Phone Number',
      type: 'tel',
      placeholder: '+1 (555) 123-4567',
      icon: Phone,
      required: false
    }
  ];

  const selectFields = [
    {
      name: 'fleetSize',
      label: 'Current Fleet Size',
      icon: Users,
      options: [
        { value: '', label: 'Select size' },
        { value: '1-5', label: '1-5 vehicles' },
        { value: '6-15', label: '6-15 vehicles' },
        { value: '16-50', label: '16-50 vehicles' },
        { value: '50+', label: '50+ vehicles' }
      ]
    },
    {
      name: 'timeline',
      label: 'Implementation Timeline',
      icon: Calendar,
      options: [
        { value: '', label: 'Select timeline' },
        { value: 'asap', label: 'ASAP - Ready to start' },
        { value: '1month', label: 'Within 1 month' },
        { value: '3months', label: 'Within 3 months' },
        { value: '6months', label: 'Within 6 months' }
      ]
    }
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        {/* Section Header */}
        <div className="contact-header">
          <h2 className="contact-title">
            Ready to Transform Your Operations?
          </h2>
          <p className="contact-subtitle">
            Get your professional TMS system implemented in 4 weeks. Contact us for a free consultation and custom proposal.
          </p>
        </div>

        <div className="contact-grid">
          {/* Contact Information */}
          <div className="contact-info">
            <div className="contact-benefits">
              <h3 className="contact-benefits-title">Why Choose Our TMS Solution?</h3>

              <div className="benefits-list">
                {[
                  {
                    icon: '💰',
                    title: 'Save $46,752 in Year 1',
                    description: '93% cost reduction compared to traditional TMS solutions'
                  },
                  {
                    icon: '⚡',
                    title: '4-Week Implementation',
                    description: 'Go from planning to production in just one month'
                  },
                  {
                    icon: '📱',
                    title: 'Mobile-First Design',
                    description: 'Works perfectly on all devices with native app experience'
                  },
                  {
                    icon: '🔒',
                    title: 'Enterprise Security',
                    description: 'Bank-level security with Notion\'s infrastructure'
                  },
                  {
                    icon: '🤖',
                    title: 'Automated Operations',
                    description: 'Smart workflows that work around the clock'
                  },
                  {
                    icon: '🛟',
                    title: '24/7 Support',
                    description: 'Dedicated support team for smooth implementation'
                  }
                ].map((benefit, index) => (
                  <div key={index} className="benefit-item">
                    <div className="benefit-icon">{benefit.icon}</div>
                    <div className="benefit-content">
                      <h4 className="benefit-title">{benefit.title}</h4>
                      <p className="benefit-description">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Details */}
            <div className="contact-details">
              <h4 className="contact-details-title">Get Started Today</h4>
              <div className="contact-details-list">
                <p>📧 Response within 24 hours</p>
                <p>📞 Free 30-minute consultation</p>
                <p>📋 Custom implementation plan</p>
                <p>🚀 4-week guaranteed timeline</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-container">
            <div className="contact-form-card">
              {/* Success Overlay */}
              {isSubmitted && (
                <div className="contact-form-success">
                  <div className="success-content">
                    <CheckCircle size={64} className="success-icon" />
                    <h3 className="success-title">Thank You!</h3>
                    <p className="success-message">
                      We'll contact you within 24 hours to begin your TMS implementation.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                {/* Basic Information */}
                {formFields.map((field) => {
                  const IconComponent = field.icon;
                  return (
                    <div key={field.name} className="form-field">
                      <label className="form-label">
                        {field.label} {field.required && <span className="form-required">*</span>}
                      </label>
                      <div className="form-input-container">
                        <IconComponent className="form-input-icon" size={20} />
                        <input
                          name={field.name}
                          type={field.type}
                          value={formData[field.name]}
                          onChange={handleInputChange}
                          placeholder={field.placeholder}
                          className={`form-input ${errors[field.name] ? 'form-input--error' : ''}`}
                        />
                      </div>
                      {errors[field.name] && (
                        <p className="form-error">
                          <AlertCircle size={16} className="form-error-icon" />
                          {errors[field.name]}
                        </p>
                      )}
                    </div>
                  );
                })}

                {/* Select Fields */}
                {selectFields.map((field) => {
                  const IconComponent = field.icon;
                  return (
                    <div key={field.name} className="form-field">
                      <label className="form-label">
                        {field.label}
                      </label>
                      <div className="form-input-container">
                        <IconComponent className="form-input-icon" size={20} />
                        <select
                          name={field.name}
                          value={formData[field.name]}
                          onChange={handleInputChange}
                          className="form-select"
                        >
                          {field.options.map(option => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  );
                })}

                {/* Message Field */}
                <div className="form-field">
                  <label className="form-label">
                    <MessageSquare size={16} className="form-label-icon" />
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your current operations and goals..."
                    rows={4}
                    className={`form-textarea ${errors.message ? 'form-textarea--error' : ''}`}
                  />
                  {errors.message && (
                    <p className="form-error">
                      <AlertCircle size={16} className="form-error-icon" />
                      {errors.message}
                    </p>
                  )}
                  <p className="form-character-count">
                    {formData.message.length}/500 characters
                  </p>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`contact-submit-btn ${isSubmitting ? 'contact-submit-btn--disabled' : ''}`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="submit-spinner"></div>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      <span>Start Implementation Process</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
