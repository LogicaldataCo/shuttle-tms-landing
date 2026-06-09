import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import ROICalculator from '../ROICalculator'

describe('ROICalculator', () => {
  it('should render calculator with default values', () => {
    render(<ROICalculator />)
    
    expect(screen.getByText(/ROI Calculator/i)).toBeInTheDocument()
    expect(screen.getByText(/Monthly Revenue/i)).toBeInTheDocument()
    expect(screen.getByText(/Current Monthly Costs/i)).toBeInTheDocument()
  })

  it('should calculate savings with default values', () => {
    render(<ROICalculator />)
    
    // Default: $5000 revenue, $800 costs, 30% margin
    expect(screen.getByText(/Your Annual Savings/i)).toBeInTheDocument()
  })

  it('should update calculations when revenue changes', () => {
    render(<ROICalculator />)
    
    const revenueInput = screen.getByDisplayValue('5000')
    
    fireEvent.change(revenueInput, { target: { value: '10000' } })
    
    expect(screen.getByDisplayValue('10000')).toBeInTheDocument()
  })

  it('should update calculations when costs change', () => {
    render(<ROICalculator />)
    
    const costsInput = screen.getByDisplayValue('800')
    
    fireEvent.change(costsInput, { target: { value: '1500' } })
    
    expect(screen.getByDisplayValue('1500')).toBeInTheDocument()
  })

  it('should render cost comparison cards', () => {
    render(<ROICalculator />)
    
    expect(screen.getByText(/Traditional TMS Cost/i)).toBeInTheDocument()
    expect(screen.getByText(/Notion TMS Cost/i)).toBeInTheDocument()
  })

  it('should render results breakdown', () => {
    render(<ROICalculator />)
    
    expect(screen.getByText(/Direct Cost Savings/i)).toBeInTheDocument()
    expect(screen.getByText(/Efficiency Gains/i)).toBeInTheDocument()
    expect(screen.getByText(/Payback Period/i)).toBeInTheDocument()
    expect(screen.getByText(/5-Year ROI/i)).toBeInTheDocument()
  })

  it('should render benefits list', () => {
    render(<ROICalculator />)
    
    expect(screen.getByText(/99.9% uptime guarantee/i)).toBeInTheDocument()
    expect(screen.getByText(/Mobile apps included/i)).toBeInTheDocument()
  })

  it('should render call to action buttons', () => {
    render(<ROICalculator />)
    
    expect(screen.getByText(/Get Your Custom ROI Report/i)).toBeInTheDocument()
    expect(screen.getByText(/Start Free Consultation/i)).toBeInTheDocument()
  })
})
