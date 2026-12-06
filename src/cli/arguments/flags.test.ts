import { describe, expect, it } from 'vitest'
import {
  getOptionalMouseButtonFlag,
  getOptionalNonNegativeIntegerFlag,
  getOptionalPositiveIntegerFlag
} from './flags'

describe('getOptionalMouseButtonFlag', () => {
  it('lowercases a known button', () => {
    expect(getOptionalMouseButtonFlag(new Map([['button', 'Forward']]), 'button')).toBe('forward')
  })

  it('rejects an unknown button instead of letting the browser press left', () => {
    expect(() => getOptionalMouseButtonFlag(new Map([['button', 'rigth']]), 'button')).toThrow(
      '--button must be one of: left, right, middle, back, forward'
    )
  })
})

it('rejects integer flags that would be rounded before the request', () => {
  const flags = new Map([['count', '9007199254740993']])
  expect(() => getOptionalPositiveIntegerFlag(flags, 'count')).toThrow(
    'Invalid positive integer for --count'
  )
  expect(() => getOptionalNonNegativeIntegerFlag(flags, 'count')).toThrow(
    'Invalid non-negative integer for --count'
  )
})

it('distinguishes an omitted integer flag from one explicitly given an empty value', () => {
  expect(getOptionalPositiveIntegerFlag(new Map(), 'count')).toBeUndefined()
  const flags = new Map([['count', '']])
  expect(() => getOptionalPositiveIntegerFlag(flags, 'count')).toThrow('Missing value for --count.')
})
