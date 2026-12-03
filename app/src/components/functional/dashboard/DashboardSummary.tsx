'use client'

import { useEffect } from 'react'
import { Alert, AlertDescription } from '@/components/ui/atoms/alert'
import { Spinner } from '@/components/ui/atoms/spinner'
import { StatsSummary } from '@/components/ui/organisms/stats-summary'
import { useEvent } from '@/store/hooks/useEvent.hook'

export const DashboardSummary: React.FC = () => {
  const { summary, eventGetSummary, isLoading, hasError, errorMessage } = useEvent()

  useEffect(() => {
    eventGetSummary()
  }, [eventGetSummary])

  if (hasError) return <Alert variant="destructive"><AlertDescription>{errorMessage}</AlertDescription></Alert>
  if (isLoading || !summary) return <Spinner />

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Visitas del {summary.from} al {summary.to}</h1>
      <StatsSummary
        totals={summary}
        byProduct={summary.byProduct.map((r) => ({ ...r, key: r.slug, label: r.name }))}
        byDate={summary.byDate.map((r) => ({ ...r, key: r.date, label: r.date }))}
      />
    </div>
  )
}
