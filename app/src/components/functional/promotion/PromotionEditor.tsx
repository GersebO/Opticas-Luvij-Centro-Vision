'use client'

import { useEffect, useState } from 'react'
import { Alert, AlertDescription } from '@/components/ui/atoms/alert'
import { Card, CardContent } from '@/components/ui/atoms/card'
import { Spinner } from '@/components/ui/atoms/spinner'
import { EntityForm, type FieldConfig, type FormValues } from '@/components/ui/organisms/entity-form'
import { CenteredLayout } from '@/components/ui/templates/centered-layout'
import { usePromotion } from '@/store/hooks/usePromotion.hook'
import type { IPromotion } from '@/store/interfaces/promotion.interface'
import { isoToLocalInput, localInputToIso, toNumber } from '@/utils/forms'

const FIELDS: FieldConfig[] = [
  { name: 'title', label: 'Título', half: true },
  { name: 'subtitle', label: 'Complemento del título', half: true },
  { name: 'price', label: 'Precio en pesos', type: 'number' },
  { name: 'conditions', label: 'Condiciones visibles', type: 'textarea' },
  { name: 'startsAt', label: 'Inicio (vacío = sin fecha)', type: 'datetime-local', half: true },
  { name: 'endsAt', label: 'Término (vacío = sin fecha)', type: 'datetime-local', half: true },
  { name: 'isActive', label: 'Activa', type: 'checkbox' },
]

const PromotionForm: React.FC<{ promotion: IPromotion | null }> = ({ promotion }) => {
  const { promotionUpsert, isLoading, hasError, errorMessage, fieldErrors } = usePromotion()
  const [saved, setSaved] = useState(false)
  const [values, setValues] = useState<FormValues>(() => ({
    title: promotion?.title ?? '',
    subtitle: promotion?.subtitle ?? '',
    price: promotion ? String(promotion.price) : '',
    conditions: promotion?.conditions ?? '',
    startsAt: isoToLocalInput(promotion?.startsAt ?? null),
    endsAt: isoToLocalInput(promotion?.endsAt ?? null),
    isActive: promotion?.isActive ?? true,
  }))

  const handleSubmit = async () => {
    setSaved(await promotionUpsert({
      id: promotion?.id,
      title: String(values.title),
      subtitle: String(values.subtitle),
      conditions: String(values.conditions),
      price: toNumber(String(values.price)),
      startsAt: localInputToIso(String(values.startsAt)),
      endsAt: localInputToIso(String(values.endsAt)),
      isActive: values.isActive === true,
    }))
  }

  return (
    <EntityForm
      fields={FIELDS}
      values={values}
      errors={fieldErrors}
      errorMessage={hasError ? errorMessage : undefined}
      successMessage={saved ? 'Promoción guardada.' : undefined}
      isLoading={isLoading}
      onChange={(name, value) => { setSaved(false); setValues((current) => ({ ...current, [name]: value })) }}
      onSubmit={handleSubmit}
    />
  )
}

/** Edita la promoción estrella (la más reciente). */
export const PromotionEditor: React.FC = () => {
  const { promotionList, promotionGetAll, hasError, errorMessage } = usePromotion()
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    promotionGetAll().then(() => setLoaded(true))
  }, [promotionGetAll])

  return (
    <CenteredLayout title="Promoción estrella" description="Lo que se muestra en la franja roja de la web." width="form">
      {!loaded ? <Spinner />
        : hasError && promotionList.length === 0 ? <Alert variant="destructive"><AlertDescription>{errorMessage}</AlertDescription></Alert>
        : (
          <Card>
            <CardContent>
              <PromotionForm key={promotionList[0]?.id ?? 'new'} promotion={promotionList[0] ?? null} />
            </CardContent>
          </Card>
        )}
    </CenteredLayout>
  )
}
