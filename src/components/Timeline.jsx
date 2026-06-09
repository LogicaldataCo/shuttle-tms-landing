import React, { useState } from 'react';
import { CheckCircle, Clock } from 'lucide-react';

const Timeline = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      week: "Week 1",
      title: "Foundation Setup",
      description: "Create all 7 databases, set up forms, and establish basic relationships. Configure public sharing and initial permissions.",
      tasks: [
        "Set up 7 core databases (Drivers, Vehicles, Shifts, etc.)",
        "Create customer booking form with validation",
        "Configure database relationships and rollups",
        "Set up basic permissions and sharing",
        "Test form submissions and data flow"
      ],
      color: "from-blue-500 to-cyan-500",
      icon: "🏗️"
    },
    {
      week: "Week 2",
      title: "Automation & Workflows",
      description: "Implement status-based triggers, automated notifications, and driver assignment algorithms. Set up confirmation systems.",
      tasks: [
        "Create automated status workflows",
        "Set up driver assignment logic",
        "Configure booking confirmations",
        "Implement notification triggers",
        "Test automated processes"
      ],
      color: "from-green-500 to-emerald-500",
      icon: "⚙️"
    },
    {
      week: "Week 3",
      title: "Mobile & Access Control",
      description: "Configure mobile dashboards, granular permissions, and driver portal access. Test real-time synchronization.",
      tasks: [
        "Set up driver mobile views",
        "Configure personalized portals",
        "Test mobile synchronization",
        "Implement GPS tracking setup",
        "Configure push notifications"
      ],
      color: "from-purple-500 to-indigo-500",
      icon: "📱"
    },
    {
      week: "Week 4",
      title: "Testing & Go-Live",
      description: "End-to-end testing, staff training, and production deployment. Monitor initial operations and optimize workflows.",
      tasks: [
        "Complete end-to-end testing",
        "Staff training and onboarding",
        "Production deployment",
        "Monitor initial operations",
        "Performance optimization"
      ],
      color: "from-orange-500 to-red-500",
      icon: "🚀"
    }
  ];

  return (
    <section id="timeline" className="timeline-section">
      <div className="timeline-container">
        {/* Section Header */}
        <div className="timeline-header">
          <h2 className="timeline-title">
            4-Week Implementation Timeline
          </h2>
          <p className="timeline-subtitle">
            Get your professional TMS system operational in just one month with our proven implementation process
          </p>
        </div>

        {/* Progress Bar */}
        <div className="timeline-progress">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Timeline Steps */}
        <div className="timeline-steps">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`timeline-step ${index % 2 === 0 ? 'timeline-step--left' : 'timeline-step--right'}`}
            >
              {/* Timeline Dot */}
              <div className="timeline-dot">
                <div
                  className="timeline-dot-inner"
                  style={{
                    background: step.color.includes('blue') ?
                      'linear-gradient(135deg, #3b82f6, #06b6d4)' :
                      step.color.includes('green') ?
                      'linear-gradient(135deg, #10b981, #34d399)' :
                      step.color.includes('purple') ?
                      'linear-gradient(135deg, #8b5cf6, #6366f1)' :
                      'linear-gradient(135deg, #f97316, #dc2626)'
                  }}
                  onClick={() => setActiveStep(index)}
                />
                {index < steps.length - 1 && (
                  <div className="timeline-line" style={{
                    background: step.color.includes('blue') ?
                      'linear-gradient(to bottom, #3b82f6, #06b6d4)' :
                      step.color.includes('green') ?
                      'linear-gradient(to bottom, #10b981, #34d399)' :
                      step.color.includes('purple') ?
                      'linear-gradient(to bottom, #8b5cf6, #6366f1)' :
                      'linear-gradient(to bottom, #f97316, #dc2626)'
                  }} />
                )}
              </div>

              {/* Content Card */}
              <div
                className={`timeline-card ${activeStep === index ? 'timeline-card--active' : ''}`}
                onClick={() => setActiveStep(index)}
              >
                <div className="timeline-card-header">
                  <div className="timeline-card-icon" style={{
                    background: step.color.includes('blue') ?
                      'linear-gradient(135deg, #3b82f6, #06b6d4)' :
                      step.color.includes('green') ?
                      'linear-gradient(135deg, #10b981, #34d399)' :
                      step.color.includes('purple') ?
                      'linear-gradient(135deg, #8b5cf6, #6366f1)' :
                      'linear-gradient(135deg, #f97316, #dc2626)'
                  }}>
                    {step.icon}
                  </div>
                  <div className="timeline-card-meta">
                    <h3 className="timeline-card-title">{step.title}</h3>
                    <p className="timeline-card-week">{step.week}</p>
                  </div>
                </div>

                <p className="timeline-card-description">
                  {step.description}
                </p>

                <div className="timeline-tasks">
                  {step.tasks.map((task, taskIndex) => (
                    <div
                      key={taskIndex}
                      className="timeline-task"
                      style={{ opacity: activeStep >= index ? 1 : 0.6 }}
                    >
                      {activeStep > index ? (
                        <CheckCircle className="timeline-task-icon timeline-task-icon--completed" size={18} />
                      ) : activeStep === index ? (
                        <Clock className="timeline-task-icon timeline-task-icon--active" size={18} />
                      ) : (
                        <div className="timeline-task-icon timeline-task-icon--pending" />
                      )}
                      <span className="timeline-task-text">{task}</span>
                    </div>
                  ))}
                </div>

                <button
                  className="timeline-card-button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveStep(index);
                  }}
                >
                  {activeStep === index ? 'Active Phase' : 'View Details'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="timeline-stats">
          <div className="timeline-stats-grid">
            {[
              { value: "4", label: "Weeks to Launch", icon: "⏱️" },
              { value: "7", label: "Databases Configured", icon: "🗄️" },
              { value: "99%", label: "Success Rate", icon: "🎯" },
              { value: "24/7", label: "Go-Live Support", icon: "🛟" }
            ].map((stat, index) => (
              <div key={index} className="timeline-stat-card">
                <div className="timeline-stat-icon">{stat.icon}</div>
                <div className="timeline-stat-value">{stat.value}</div>
                <div className="timeline-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="timeline-cta">
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Start Your Implementation
          </button>
          <p className="timeline-cta-description">
            Join hundreds of transportation companies already using our proven TMS system
          </p>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
