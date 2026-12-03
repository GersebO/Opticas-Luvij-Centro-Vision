import { create } from 'zustand'
import { eventService } from '@/store/services/event.service'
import { parseApiError } from '@/utils/apiError'
import type { IEventSummary } from '@/store/interfaces/event.interface'

interface EventState {
  summary: IEventSummary | null
  isLoading: boolean
  hasError: boolean
  errorMessage: string
  eventGetSummary: (from?: string, to?: string) => Promise<void>
}

export const useEventStore = create<EventState>((set) => ({
  summary: null,
  isLoading: false,
  hasError: false,
  errorMessage: '',
  eventGetSummary: async (from, to) => {
    set({ isLoading: true, hasError: false, errorMessage: '' })
    try {
      const { data } = await eventService.getSummary(from, to)
      set({ summary: data.data!, isLoading: false })
    } catch (err) {
      const { message } = parseApiError(err, 'No se pudo cargar el resumen')
      set({ isLoading: false, hasError: true, errorMessage: message })
    }
  },
}))
