import React, { useState, useMemo } from 'react';
import { Calculator, TrendingUp, DollarSign, BarChart3, CheckCircle } from 'lucide-react';

const ROICalculator = () => {
  const [inputs, setInputs] = useState({
    monthlyRevenue: 5000,
    currentCosts: 800,
    targetMargin: 30
  });

  // Calculate ROI using useMemo to avoid cascading renders
  const results = useMemo(() => {
    const { monthlyRevenue, currentCosts } = inputs;

    // Traditional TMS annual cost: $50,000 + current costs
    const traditionalCost = 50000 + (currentCosts * 12);

    // Notion TMS annual cost: $1,248 + setup
    const notionCost = 1248 + 3000;

    // Calculate potential savings
    const annualSavings = Math.max(0, traditionalCost - notionCost);

    // Enhanced operations savings (estimated 15% efficiency improvement)
    const efficiencySavings = monthlyRevenue * 12 * 0.15;

    const totalSavings = annualSavings + efficiencySavings;

    // Payback period (months)
    const paybackPeriod = notionCost > 0 ? Math.ceil(notionCost / (totalSavings / 12)) : 0;

    // ROI calculation
    const roi = notionCost > 0 ? ((totalSavings - notionCost) / notionCost) * 100 : 0;

    return {
      annualSavings,
      efficiencySavings,
      totalSavings,
      paybackPeriod,
      roi
    };
  }, [inputs]);

  const handleInputChange = (field, value) => {
    setInputs(prev => ({
      ...prev,
      [field]: parseFloat(value) || 0
    }));
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatPercentage = (value) => {
    return `${value.toFixed(1)}%`;
  };

  return (
    <section id="roi" className="roi-section">
      <div className="roi-container">
        {/* Section Header */}
        <div className="roi-header">
          <div className="roi-badge">
            <Calculator className="roi-badge-icon" size={20} />
            <span className="roi-badge-text">Interactive ROI Calculator</span>
          </div>

          <h2 className="roi-title">
            Calculate Your Potential Savings
          </h2>
          <p className="roi-subtitle">
            See exactly how much you can save by switching from traditional TMS to our Notion-based solution
          </p>
        </div>

        <div className="roi-grid">
          {/* Calculator Inputs */}
          <div className="roi-inputs">
            {/* Business Metrics Card */}
            <div className="business-metrics-card">
              <div className="business-metrics-header">
                <div className="business-metrics-icon">
                  <BarChart3 size={24} />
                </div>
                <h3 className="business-metrics-title">
                  Your Business Metrics
                </h3>
                <p className="business-metrics-subtitle">
                  Enter your current business data to calculate savings
                </p>
              </div>

              <div className="business-metrics-form">
                {/* Monthly Revenue Input */}
                <div className="metric-input-group">
                  <label className="metric-input-label">
                    <DollarSign size={18} className="metric-input-icon" />
                    Monthly Revenue
                  </label>
                  <div className="metric-input-container">
                    <span className="metric-input-currency">$</span>
                    <input
                      type="number"
                      value={inputs.monthlyRevenue}
                      onChange={(e) => handleInputChange('monthlyRevenue', e.target.value)}
                      className="metric-input-field"
                      min="0"
                      step="500"
                      placeholder="5000"
                    />
                  </div>
                  <div className="metric-input-range">
                    <span>$1,000</span>
                    <span>$50,000+</span>
                  </div>
                </div>

                {/* Current Costs Input */}
                <div className="metric-input-group">
                  <label className="metric-input-label">
                    <DollarSign size={18} className="metric-input-icon" />
                    Current Monthly Costs
                  </label>
                  <div className="metric-input-container">
                    <span className="metric-input-currency">$</span>
                    <input
                      type="number"
                      value={inputs.currentCosts}
                      onChange={(e) => handleInputChange('currentCosts', e.target.value)}
                      className="metric-input-field"
                      min="0"
                      step="100"
                      placeholder="800"
                    />
                  </div>
                  <div className="metric-input-range">
                    <span>$200</span>
                    <span>$5,000</span>
                  </div>
                </div>

                {/* Target Margin Input */}
                <div className="metric-input-group">
                  <label className="metric-input-label">
                    <TrendingUp size={18} className="metric-input-icon" />
                    Target Margin
                  </label>
                  <div className="metric-slider-container">
                    <input
                      type="range"
                      value={inputs.targetMargin}
                      onChange={(e) => handleInputChange('targetMargin', e.target.value)}
                      className="metric-slider"
                      min="10"
                      max="50"
                      step="5"
                    />
                    <div className="metric-slider-value">
                      <span className="metric-slider-number">{inputs.targetMargin}%</span>
                    </div>
                  </div>
                  <div className="metric-input-range">
                    <span>10%</span>
                    <span>50%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Cost Comparison Summary */}
            <div className="cost-comparison-grid">
              <div className="cost-comparison-card cost-comparison-card--traditional">
                <div className="cost-comparison-header">
                  <div className="cost-comparison-icon">💸</div>
                  <h4 className="cost-comparison-title">Traditional TMS Cost</h4>
                </div>
                <div className="cost-comparison-amount">
                  {formatCurrency(50000 + (inputs.currentCosts * 12))}
                </div>
                <p className="cost-comparison-description">
                  Annual cost including software + your current expenses
                </p>
              </div>

              <div className="cost-comparison-card cost-comparison-card--notion">
                <div className="cost-comparison-header">
                  <div className="cost-comparison-icon">🚀</div>
                  <h4 className="cost-comparison-title">Notion TMS Cost</h4>
                </div>
                <div className="cost-comparison-amount">
                  {formatCurrency(4248)}
                </div>
                <p className="cost-comparison-description">
                  First year total (includes setup)
                </p>
              </div>
            </div>
          </div>

          {/* Results Display */}
          <div className="roi-results">
            {/* Main Savings Result */}
            <div className="savings-highlight-card">
              <div className="savings-highlight-content">
                <div className="savings-highlight-header">
                  <TrendingUp className="savings-highlight-icon" size={32} />
                  <h3 className="savings-highlight-title">Your Annual Savings</h3>
                </div>
                <div className="savings-highlight-amount">
                  {formatCurrency(results.totalSavings)}
                </div>
                <p className="savings-highlight-description">
                  Save thousands while gaining superior functionality
                </p>
              </div>
            </div>

            {/* Detailed Breakdown */}
            <div className="results-breakdown">
              <div className="result-card">
                <div className="result-amount result-amount--blue">
                  {formatCurrency(results.annualSavings)}
                </div>
                <p className="result-label">Direct Cost Savings</p>
              </div>

              <div className="result-card">
                <div className="result-amount result-amount--green">
                  {formatCurrency(results.efficiencySavings)}
                </div>
                <p className="result-label">Efficiency Gains</p>
              </div>

              <div className="result-card">
                <div className="result-amount result-amount--purple">
                  {results.paybackPeriod} months
                </div>
                <p className="result-label">Payback Period</p>
              </div>

              <div className="result-card">
                <div className="result-amount result-amount--orange">
                  {formatPercentage(results.roi)}
                </div>
                <p className="result-label">5-Year ROI</p>
              </div>
            </div>

            {/* Benefits List */}
            <div className="benefits-list-card">
              <h4 className="benefits-list-title">Additional Benefits</h4>
              <ul className="benefits-list">
                {[
                  "99.9% uptime guarantee",
                  "Mobile apps included",
                  "Real-time GPS tracking",
                  "Automated operations",
                  "Professional customer experience",
                  "24/7 technical support"
                ].map((benefit, index) => (
                  <li key={index} className="benefit-item">
                    <CheckCircle className="benefit-icon" size={16} />
                    <span className="benefit-text">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Call to Action */}
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary roi-cta-button"
            >
              Get Your Custom ROI Report
            </button>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="roi-bottom-cta">
          <div className="roi-bottom-cta-card">
            <h3 className="roi-bottom-cta-title">
              Ready to Transform Your Operations?
            </h3>
            <p className="roi-bottom-cta-description">
              Join hundreds of transportation companies already saving thousands with our Notion TMS solution
            </p>
            <div className="roi-bottom-cta-buttons">
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary"
              >
                Start Free Consultation
              </button>
              <button
                onClick={() => document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-secondary"
              >
                View Implementation Plan
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ROICalculator;
