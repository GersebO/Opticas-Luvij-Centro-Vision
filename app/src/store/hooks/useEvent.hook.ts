import { useEventStore } from '@/store/zustand/event.store'

export const useEvent = () => {
  const summary = useEventStore((s) => s.summary)
  const eventGetSummary = useEventStore((s) => s.eventGetSummary)
  const isLoading = useEventStore((s) => s.isLoading)
  const hasError = useEventStore((s) => s.hasError)
  const errorMessage = useEventStore((s) => s.errorMessage)

  return { summary, eventGetSummary, isLoading, hasError, errorMessage }
}
