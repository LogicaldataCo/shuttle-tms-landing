import React from 'react';
import { Settings, Database, GitBranch, Users, DollarSign, MapPin, Phone, Mail, CheckCircle, Clock, Route, Languages, Star, Car, Shield, Zap, Globe, ArrowRight, BookOpen, Users as UsersIcon } from 'lucide-react';
import { useRouter } from '../../context';

const DATABASES = [
  { id: 'drivers', name: 'Drivers Database', icon: Users, fields: ['Name', 'Phone', 'Email', 'Role', 'Status', 'Rating'], relations: ['Vehicles', 'Shifts'] },
  { id: 'vehicles', name: 'Vehicles Database', icon: Car, fields: ['License Plate', 'Model', 'Capacity', 'Status'], relations: ['Drivers', 'Shifts'] },
  { id: 'shifts', name: 'Shifts Database', icon: Clock, fields: ['Customer', 'Pickup', 'Tour Type', 'Priority'], relations: ['Drivers', 'Vehicles', 'Active Ops'] },
  { id: 'activeOps', name: 'Active Operations', icon: Zap, fields: ['Trip ID', 'Status', 'Priority', 'GPS'], relations: ['Shifts'] },
  { id: 'margin', name: 'Margin Analysis', icon: DollarSign, fields: ['Revenue', 'Costs', 'Margin'], relations: ['Shifts'] },
  { id: 'applications', name: 'Driver Applications', icon: BookOpen, fields: ['Name', 'Experience', 'Languages'], relations: ['Drivers'] },
  { id: 'portal', name: 'Driver Portal', icon: Shield, fields: ['Profile', 'Views', 'Mobile'], relations: ['Drivers'] }
];

const WORKFLOW_STEPS = [
  { step: 1, title: 'Customer Submission', icon: BookOpen, color: 'blue' },
  { step: 2, title: 'Auto Database Entry', icon: Database, color: 'green' },
  { step: 3, title: 'Status Confirmation', icon: CheckCircle, color: 'purple' },
  { step: 4, title: 'Driver Assignment', icon: Users, color: 'orange' },
  { step: 5, title: 'Live Tracking', icon: Route, color: 'red' },
  { step: 6, title: 'Mobile Notification', icon: Phone, color: 'cyan' },
  { step: 7, title: 'Completion', icon: Clock, color: 'emerald' }
];

const TEAM = [
  { name: 'Giorgi Mamaladze', role: 'Premium Driver', rating: 4.8, trips: 245, languages: ['Georgian', 'English', 'Russian'], vehicle: 'Toyota Camry' },
  { name: 'David Kvaratskhelia', role: 'Premium Driver', rating: 4.8, trips: 180, languages: ['Georgian', 'English', 'Spanish'], vehicle: 'Mercedes E-Class' }
];

const FLEET = [
  { plate: 'SD-001', model: 'Toyota Camry', capacity: 4 },
  { plate: 'SD-002', model: 'Mercedes-Benz E-Class', capacity: 4 }
];

const PRICING = [
  { type: 'Airport Transfer', base: 45 },
  { type: 'City Tour', base: 150 },
  { type: 'Wine Tour', base: 1200 },
  { type: 'Mountain Tour', base: 800 },
  { type: 'Adventure Tour', base: 600 },
  { type: 'Historical Tour', base: 1200 }
];

const FEATURES = [
  { icon: Globe, title: '8 Languages' },
  { icon: MapPin, title: 'GPS Tracking' },
  { icon: Shield, title: 'Auto Confirmations' },
  { icon: Star, title: 'Performance Analytics' },
  { icon: Clock, title: 'Real-time Status' },
  { icon: Users, title: 'Priority Matching' }
];

const ArchitectDashboard = () => {
  const { navigate } = useRouter();
  return (
    <div className="architect-page">
      <header className="architect-header">
        <div className="header-content">
          <div className="header-left">
            <button onClick={() => navigate('home')} className="back-btn">
              <ArrowRight size={18} style={{ transform: 'rotate(180deg)' }} /> Back
            </button>
            <div className="header-title">
              <Settings size={28} />
              <div>
                <h1>Shuttle Dispatch TMS</h1>
                <p>Project Architect & Documentation</p>
              </div>
            </div>
          </div>
          <div className="header-badges">
            <span className="badge production"><CheckCircle size={14} /> Production Ready</span>
            <span className="badge complete">22/22 Tasks Complete</span>
          </div>
        </div>
      </header>

      <nav className="architect-nav">
        <div className="nav-content">
          <a href="#overview" className="nav-item active">Overview</a>
          <a href="#architecture" className="nav-item">Architecture</a>
          <a href="#workflows" className="nav-item">Workflows</a>
          <a href="#team" className="nav-item">Team & Fleet</a>
          <a href="#pricing" className="nav-item">Pricing</a>
          <a href="#features" className="nav-item">Features</a>
        </div>
      </nav>

      <main className="architect-content">
        <section id="overview" className="content-section">
          <h2>🏠 Project Overview</h2>
          <p className="section-desc">Complete Transportation Management System built for Tbilisi shuttle dispatch operations.</p>
          <div className="overview-grid">
            <div className="overview-card"><MapPin size={20} /><div><h4>Location</h4><p>Tbilisi, Georgia</p></div></div>
            <div className="overview-card"><Phone size={20} /><div><h4>Contact</h4><p>+995 597 775 309</p></div></div>
            <div className="overview-card"><Mail size={20} /><div><h4>Email</h4><p>Travelinker99@gmail.com</p></div></div>
            <div className="overview-card highlight"><CheckCircle size={20} /><div><h4>Status</h4><p>100% Complete</p></div></div>
          </div>
        </section>

        <section id="architecture" className="content-section">
          <h2>🏗️ System Architecture</h2>
          <p className="section-desc">7 interconnected databases forming a complete transportation management ecosystem.</p>
          
          <div className="arch-diagram">
            <div className="arch-central"><Database size={28} /><span>Shifts</span></div>
            <div className="arch-satellites">
              <div className="satellite" style={{ left: 0 }}><Users size={16} /> Drivers</div>
              <div className="satellite" style={{ top: -10 }}><Car size={16} /> Vehicles</div>
              <div className="satellite" style={{ right: 0 }}><Zap size={16} /> Active Ops</div>
              <div className="satellite" style={{ bottom: -10 }}><DollarSign size={16} /> Margin</div>
            </div>
          </div>

          <div className="databases-grid">
            {DATABASES.map(db => { const Icon = db.icon; return (
              <div key={db.id} className={`db-card ${db.id}`}>
                <div className="db-header"><Icon size={20} /><h3>{db.name}</h3></div>
                <div className="db-fields"><span>Fields:</span><div>{db.fields.map((f, i) => <span key={i} className="field-tag">{f}</span>)}</div></div>
                <div className="db-relations"><span>Relations:</span><div>{db.relations.map((r, i) => <span key={i} className="rel-tag"><GitBranch size={10} />{r}</span>)}</div></div>
              </div>
            );})}
          </div>
        </section>

        <section id="workflows" className="content-section">
          <h2>📋 Operational Workflows</h2>
          <p className="section-desc">End-to-end automated processes from customer booking to trip completion.</p>
          
          <div className="workflow-timeline">
            {WORKFLOW_STEPS.map((step, idx) => { const Icon = step.icon; return (
              <div key={step.step} className="workflow-item">
                <div className={`workflow-dot ${step.color}`}><Icon size={14} /></div>
                <div className="workflow-content">
                  <span className="step-num">Step {step.step}</span>
                  <h4>{step.title}</h4>
                </div>
                {idx < WORKFLOW_STEPS.length - 1 && <div className="workflow-line"></div>}
              </div>
            );})}
          </div>

          <div className="assignment-section">
            <h3>🎯 Driver Assignment Logic</h3>
            <div className="logic-grid">
              <div className="logic-card vip"><h4>VIP Tours</h4><p>Highest-rated driver (4.8★+)</p></div>
              <div className="logic-card high"><h4>High Priority</h4><p>Experienced driver (150+ trips)</p></div>
              <div className="logic-card standard"><h4>Standard</h4><p>Any available qualified driver</p></div>
            </div>
          </div>
        </section>

        <section id="team" className="content-section">
          <h2>👥 Team & Fleet</h2>
          <p className="section-desc">Professional drivers and well-maintained fleet vehicles.</p>
          
          <h3 className="subsection-title">Drivers</h3>
          <div className="team-grid">
            {TEAM.map(member => (
              <div key={member.name} className="team-card">
                <div className="team-avatar"><UsersIcon size={24} /></div>
                <div className="team-info">
                  <h4>{member.name}</h4>
                  <p className="role">{member.role}</p>
                  <div className="team-meta">
                    <span><Star size={12} /> {member.rating} ★</span>
                    <span>{member.trips} trips</span>
                  </div>
                  <p className="langs"><Languages size={12} />{member.languages.join(', ')}</p>
                  <p className="vehicle"><Car size={12} />{member.vehicle}</p>
                </div>
                <div className="status-badge available">Available</div>
              </div>
            ))}
          </div>

          <h3 className="subsection-title">Fleet</h3>
          <div className="fleet-grid">
            {FLEET.map(v => (
              <div key={v.plate} className="fleet-card">
                <Car size={24} />
                <div><h4>{v.plate}</h4><p>{v.model}</p><span><UsersIcon size={12} />{v.capacity} passengers</span></div>
                <div className="status-badge active">Active</div>
              </div>
            ))}
          </div>
        </section>

        <section id="pricing" className="content-section">
          <h2>💰 Service Pricing</h2>
          <p className="section-desc">Transparent pricing with automated calculations based on your Notion formulas.</p>
          
          <div className="pricing-grid">
            {PRICING.map((p, i) => (
              <div key={i} className="pricing-card">
                <h3>{p.type}</h3>
                <div className="price"><span className="currency">$</span><span className="amount">{p.base}</span></div>
                <p className="price-note">Base price</p>
              </div>
            ))}
          </div>

          <div className="pricing-notes">
            <div className="note"><h4>💎 VIP Add-on</h4><p>+ $20 - $200</p></div>
            <div className="note"><h4>🚨 Emergency Add-on</h4><p>+ $50 - $400</p></div>
            <div className="note"><h4>🎓 Guide Add-on</h4><p>+ $25 - $150</p></div>
          </div>
        </section>

        <section id="features" className="content-section">
          <h2>✨ Key Features</h2>
          <p className="section-desc">Comprehensive transportation management capabilities.</p>
          
          <div className="features-grid">
            {FEATURES.map((f, i) => { const Icon = f.icon; return (
              <div key={i} className="feature-card">
                <Icon size={24} />
                <h4>{f.title}</h4>
              </div>
            );})}
          </div>
        </section>
      </main>
    </div>
  );
};

export default ArchitectDashboard;
