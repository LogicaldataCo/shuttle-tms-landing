import { describe, it, expect, vi } from 'vitest'
import { renderHook, act, waitFor } from '@testing-library/react'
import { RouterProvider, useRouter } from '../RouterContext'

// Helper to wrap hook with provider
const wrapper = ({ children }) => (
  <RouterProvider>{children}</RouterProvider>
)

describe('RouterContext', () => {
  beforeEach(() => {
    // Reset location and history before each test
    delete window.location
    window.location = {
      pathname: '/',
      hash: '',
      search: '',
      reload: vi.fn(),
      replace: vi.fn(),
      assign: vi.fn()
    }
    window.history = {
      pushState: vi.fn(),
      back: vi.fn(),
      forward: vi.fn(),
      length: 1
    }
  })

  it('should initialize with root route', () => {
    const { result } = renderHook(() => useRouter(), { wrapper })
    
    expect(result.current.route).toBe('home')
  })

  it('should navigate to a new route', async () => {
    const { result } = renderHook(() => useRouter(), { wrapper })
    
    act(() => {
      result.current.navigate('booking')
    })
    
    // Wait for state to update
    await waitFor(() => {
      expect(result.current.route).toBe('booking')
    })
  })

  it('should return to previous route when goBack is called', async () => {
    // Mock history.back to test behavior
    const backSpy = vi.spyOn(window.history, 'back')
    
    const { result } = renderHook(() => useRouter(), { wrapper })
    
    // Navigate to booking first
    act(() => {
      result.current.navigate('booking')
    })
    
    await waitFor(() => {
      expect(result.current.route).toBe('booking')
    })
    
    // Then navigate to architect
    act(() => {
      result.current.navigate('architect')
    })
    
    await waitFor(() => {
      expect(result.current.route).toBe('architect')
    })
    
    // Go back
    act(() => {
      result.current.goBack()
    })
    
    // Verify history.back was called
    expect(backSpy).toHaveBeenCalled()
  })

  it('should stay at current route when goBack called with no history', async () => {
    const { result } = renderHook(() => useRouter(), { wrapper })
    
    // First navigate somewhere
    act(() => {
      result.current.navigate('booking')
    })
    
    await waitFor(() => {
      expect(result.current.route).toBe('booking')
    })
    
    // Try to go back (no history yet from this starting point)
    act(() => {
      result.current.goBack()
    })
    
    // Should stay on current route since no history
    expect(result.current.route).toBe('booking')
  })

  it('should update window location path on navigation', () => {
    const { result } = renderHook(() => useRouter(), { wrapper })
    
    act(() => {
      result.current.navigate('booking')
    })
    
    // Verify that history.pushState was called with the correct path
    expect(window.history.pushState).toHaveBeenCalledWith({}, '', '/book')
  })

  it('should expose currentRoute alias', () => {
    const { result } = renderHook(() => useRouter(), { wrapper })
    
    expect(result.current.currentRoute).toBe('home')
    expect(result.current.route).toBe(result.current.currentRoute)
  })
})