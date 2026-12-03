import { describe, it, expect } from 'vitest'
import { shortDate } from '@/utils/format'

describe('shortDate', () => {
  it('muestra día-mes-año sin cambiar de día', () => {
    expect(shortDate('2026-01-05')).toBe('05-01-2026')
  })
})
