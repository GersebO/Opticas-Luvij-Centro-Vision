'use client'

import { useEffect } from 'react'
import { Alert, AlertDescription } from '@/components/ui/atoms/alert'
import { Spinner } from '@/components/ui/atoms/spinner'
import { StatsSummary } from '@/components/ui/organisms/stats-summary'
import { CenteredLayout } from '@/components/ui/templates/centered-layout'
import { useEvent } from '@/store/hooks/useEvent.hook'
import { shortDate } from '@/utils/format'

export const DashboardSummary: React.FC = () => {
  const { summary, eventGetSummary, isLoading, hasError, errorMessage } = useEvent()

  useEffect(() => {
    eventGetSummary()
  }, [eventGetSummary])

  return (
    <CenteredLayout title="Resumen" description={summary ? `Visitas del ${shortDate(summary.from)} al ${shortDate(summary.to)}` : undefined}>
      {hasError ? <Alert variant="destructive"><AlertDescription>{errorMessage}</AlertDescription></Alert>
        : isLoading || !summary ? <Spinner />
        : (
          <StatsSummary
            totals={summary}
            byProduct={summary.byProduct.map((r) => ({ ...r, key: r.slug, label: r.name }))}
            byDate={summary.byDate.map((r) => ({ ...r, key: r.date, label: shortDate(r.date) }))}
          />
        )}
    </CenteredLayout>
  )
}
