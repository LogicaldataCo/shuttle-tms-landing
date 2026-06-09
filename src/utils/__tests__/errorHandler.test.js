import { describe, it, expect, vi } from 'vitest'
import { ErrorHandler, errorHandler, handleError } from '../errorHandler'

describe('errorHandler', () => {
  describe('ErrorHandler class', () => {
    it('should create an instance with error patterns', () => {
      const handler = new ErrorHandler()
      expect(handler.errorPatterns).toBeDefined()
      expect(handler.errorPatterns.import).toBeDefined()
      expect(handler.errorPatterns.build).toBeDefined()
    })

    it('should analyze errors and return structured result', () => {
      const handler = new ErrorHandler()
      const result = handler.analyzeError(new Error('Module not found'))
      
      expect(result).toHaveProperty('error')
      expect(result).toHaveProperty('patterns')
      expect(result).toHaveProperty('suggestions')
      expect(result).toHaveProperty('recoveryActions')
      expect(result).toHaveProperty('severity')
      expect(result).toHaveProperty('category')
    })

    it('should match import error patterns', () => {
      const handler = new ErrorHandler()
      const result = handler.analyzeError('Cannot find module react')
      
      expect(result.patterns.some(p => p.category === 'import')).toBe(true)
      expect(result.category).toBe('import')
    })

    it('should match build error patterns', () => {
      const handler = new ErrorHandler()
      const result = handler.analyzeError('Syntax error in JSX')
      
      expect(result.patterns.some(p => p.category === 'build')).toBe(true)
      expect(result.category).toBe('build')
    })

    it('should return unknown category for unrecognized errors', () => {
      const handler = new ErrorHandler()
      const result = handler.analyzeError('Some random error message')
      
      expect(result.category).toBe('unknown')
      expect(result.patterns).toHaveLength(0)
    })

    it('should generate suggestions based on error type', () => {
      const handler = new ErrorHandler()
      const result = handler.analyzeError('Module not found', { file: 'src/App.jsx' })
      
      expect(result.suggestions.length).toBeGreaterThan(0)
      expect(result.suggestions.some(s => s.includes('npm install'))).toBe(true)
    })

    it('should determine severity based on error category', () => {
      const handler = new ErrorHandler()
      
      const runtimeResult = handler.analyzeError('Cannot read property of undefined')
      expect(runtimeResult.severity).toBe('high')
      
      const importResult = handler.analyzeError('Module not found')
      expect(importResult.severity).toBe('medium')
    })

    it('should analyze file type from filename', () => {
      const handler = new ErrorHandler()
      
      expect(handler.analyzeFileType('useAuth.js')).toBe('hook')
      expect(handler.analyzeFileType('Button.jsx')).toBe('component')
      expect(handler.analyzeFileType('helpers.js')).toBe('utility')
    })

    it('should find related files based on file path', () => {
      const handler = new ErrorHandler()
      const related = handler.findRelatedFiles('src/components/Button.jsx')
      
      expect(related).toContain('src/App.jsx')
    })
  })

  describe('handleError convenience function', () => {
    it('should use singleton instance', () => {
      const result = handleError('Test error')
      
      expect(result).toHaveProperty('error', 'Test error')
      expect(result).toHaveProperty('patterns')
    })

    it('should handle Error objects', () => {
      const error = new Error('Test error message')
      const result = handleError(error)
      
      expect(result.error).toBe('Test error message')
      expect(result.stackTrace).toBeDefined()
    })

    it('should handle string errors', () => {
      const result = handleError('String error')
      
      expect(result.error).toBe('String error')
    })
  })

  describe('singleton instance', () => {
    it('should be exported as errorHandler', () => {
      expect(errorHandler).toBeInstanceOf(ErrorHandler)
    })

    it('should analyze errors', () => {
      const result = errorHandler.analyzeError('Test error')
      expect(result).toHaveProperty('error')
    })
  })
})
