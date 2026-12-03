'use client'

// El producto abierto vive en la URL (#producto/<slug>): así sirve como enlace directo (RF-F07)
// y el botón Atrás del navegador cierra el detalle (RF-F06).
import { useCallback, useSyncExternalStore } from 'react'
import { productHash, slugFromHash } from '@/utils/productHash'

const CHANGE = 'luvij:route'

function subscribe(notify: () => void) {
  const events = ['popstate', 'hashchange', CHANGE]
  events.forEach((name) => window.addEventListener(name, notify))
  return () => events.forEach((name) => window.removeEventListener(name, notify))
}

export function useProductRoute() {
  const slug = useSyncExternalStore(subscribe, () => slugFromHash(window.location.hash), () => null)

  const open = useCallback((next: string) => {
    window.history.pushState({ ...window.history.state, luvijDetail: true }, '', productHash(next))
    window.dispatchEvent(new Event(CHANGE))
  }, [])

  const close = useCallback(() => {
    if (window.history.state?.luvijDetail) {
      window.history.back() // se abrió desde la página: volver deja el historial limpio
    } else {
      window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search)
      window.dispatchEvent(new Event(CHANGE))
    }
  }, [])

  return { slug, open, close }
}
