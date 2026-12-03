import { describe, it, expect, beforeEach, vi } from 'vitest'
import { act, renderHook, waitFor } from '@testing-library/react'
import { useProductRoute } from '@/components/functional/landing/useProductRoute'

describe('useProductRoute (RF-F06, RF-F07)', () => {
  beforeEach(() => window.history.replaceState(null, '', '/'))

  it('abre el producto del enlace directo y al cerrar limpia la URL', () => {
    window.history.replaceState(null, '', '/#producto/sol')
    const { result } = renderHook(() => useProductRoute())
    expect(result.current.slug).toBe('sol')
    act(() => result.current.close())
    expect(result.current.slug).toBeNull()
    expect(window.location.hash).toBe('')
  })

  it('abrir desde la página agrega historial; cerrar vuelve atrás', async () => {
    const back = vi.spyOn(window.history, 'back')
    const { result } = renderHook(() => useProductRoute())
    act(() => result.current.open('pasta'))
    expect(window.location.hash).toBe('#producto/pasta')
    expect(result.current.slug).toBe('pasta')
    act(() => result.current.close())
    expect(back).toHaveBeenCalled()
    await waitFor(() => expect(result.current.slug).toBeNull()) // popstate = botón Atrás
  })
})
