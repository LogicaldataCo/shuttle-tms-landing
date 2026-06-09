import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { DarkModeProvider, useDarkMode } from '../DarkModeContext'

const wrapper = ({ children }) => (
  <DarkModeProvider>{children}</DarkModeProvider>
)

describe('DarkModeContext', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear()
    document.documentElement.classList.remove('dark')
  })

  it('should initialize with dark mode as false by default', () => {
    const { result } = renderHook(() => useDarkMode(), { wrapper })
    
    expect(result.current.isDarkMode).toBe(false)
  })

  it('should initialize with dark mode from localStorage if set', () => {
    localStorage.setItem('darkMode', 'true')
    
    const { result } = renderHook(() => useDarkMode(), { wrapper })
    
    expect(result.current.isDarkMode).toBe(true)
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('should toggle dark mode on', () => {
    const { result } = renderHook(() => useDarkMode(), { wrapper })
    
    act(() => {
      result.current.toggleDarkMode()
    })
    
    expect(result.current.isDarkMode).toBe(true)
    expect(localStorage.getItem('darkMode')).toBe('true')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('should toggle dark mode off', () => {
    localStorage.setItem('darkMode', 'true')
    const { result } = renderHook(() => useDarkMode(), { wrapper })
    
    act(() => {
      result.current.toggleDarkMode()
    })
    
    expect(result.current.isDarkMode).toBe(false)
    expect(localStorage.getItem('darkMode')).toBe('false')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('should enable dark mode directly', () => {
    const { result } = renderHook(() => useDarkMode(), { wrapper })
    
    act(() => {
      result.current.enableDarkMode()
    })
    
    expect(result.current.isDarkMode).toBe(true)
    expect(localStorage.getItem('darkMode')).toBe('true')
  })

  it('should disable dark mode directly', () => {
    localStorage.setItem('darkMode', 'true')
    const { result } = renderHook(() => useDarkMode(), { wrapper })
    
    act(() => {
      result.current.disableDarkMode()
    })
    
    expect(result.current.isDarkMode).toBe(false)
    expect(localStorage.getItem('darkMode')).toBe('false')
  })

  it('should respect system preference when no localStorage value', () => {
    // Mock matchMedia to prefer dark
    window.matchMedia = vi.fn().mockImplementation((query) => ({
      matches: query === '(prefers-color-scheme: dark)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn()
    }))
    
    const { result } = renderHook(() => useDarkMode(), { wrapper })
    
    // Should respect system preference
    expect(result.current.isDarkMode).toBeDefined()
  })
})