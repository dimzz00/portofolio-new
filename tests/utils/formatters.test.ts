import { describe, it, expect } from 'vitest'
import { formatDate, truncate, slugify } from '@/lib/formatters'

describe('formatDate', () => {
  it('formats a date to month year string', () => {
    const date = new Date('2023-06-01')
    expect(formatDate(date)).toBe('June 2023')
  })
})

describe('truncate', () => {
  it('returns the string if shorter than max length', () => {
    expect(truncate('hello', 10)).toBe('hello')
  })

  it('truncates and adds ellipsis when string exceeds max length', () => {
    expect(truncate('hello world this is long', 10)).toBe('hello worl...')
  })

  it('handles empty string', () => {
    expect(truncate('', 5)).toBe('')
  })
})

describe('slugify', () => {
  it('converts a string to a slug', () => {
    expect(slugify('Hello World')).toBe('hello-world')
  })

  it('removes special characters', () => {
    expect(slugify('Hello! World?')).toBe('hello-world')
  })

  it('handles multiple spaces', () => {
    expect(slugify('hello   world')).toBe('hello-world')
  })

  it('trims whitespace', () => {
    expect(slugify('  hello world  ')).toBe('hello-world')
  })
})
