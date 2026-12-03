'use client'

import { useEffect, useState } from 'react'
import { Alert, AlertDescription } from '@/components/ui/atoms/alert'
import { Spinner } from '@/components/ui/atoms/spinner'
import { EntityForm, type FieldConfig, type FormValues } from '@/components/ui/organisms/entity-form'
import { useStore } from '@/store/hooks/useStore.hook'
import type { IStore } from '@/store/interfaces/store.interface'

const FIELDS: FieldConfig[] = [
  { name: 'address', label: 'Dirección' },
  { name: 'unit', label: 'Local' },
  { name: 'mall', label: 'Centro comercial' },
  { name: 'city', label: 'Ciudad' },
  { name: 'phone', label: 'Teléfono visible' },
  { name: 'whatsapp', label: 'WhatsApp (solo dígitos)', hint: 'Con código de país, ej. 56993255004' },
  { name: 'schedule', label: 'Horario', type: 'textarea', hint: 'Vacío = no se muestra' },
  { name: 'instagramUrl', label: 'Instagram', hint: 'https://…' },
  { name: 'facebookUrl', label: 'Facebook', hint: 'https://…' },
]

const StoreForm: React.FC<{ store: IStore }> = ({ store }) => {
  const { storeUpsert, isLoading, hasError, errorMessage, fieldErrors } = useStore()
  const [saved, setSaved] = useState(false)
  const [values, setValues] = useState<FormValues>(() =>
    Object.fromEntries(FIELDS.map(({ name }) => [name, String(store[name as keyof IStore] ?? '')])),
  )

  const handleSubmit = async () => {
    const text = (name: string) => String(values[name]).trim()
    setSaved(await storeUpsert({
      address: text('address'), unit: text('unit'), mall: text('mall'), city: text('city'),
      phone: text('phone'), whatsapp: text('whatsapp'), schedule: text('schedule') || null,
      instagramUrl: text('instagramUrl') || null, facebookUrl: text('facebookUrl') || null,
    }))
  }

  return (
    <EntityForm
      fields={FIELDS}
      values={values}
      errors={fieldErrors}
      errorMessage={hasError ? errorMessage : undefined}
      successMessage={saved ? 'Datos guardados.' : undefined}
      isLoading={isLoading}
      onChange={(name, value) => { setSaved(false); setValues((current) => ({ ...current, [name]: value })) }}
      onSubmit={handleSubmit}
    />
  )
}

export const StoreSettings: React.FC = () => {
  const { store, storeGet, hasError, errorMessage } = useStore()

  useEffect(() => {
    storeGet()
  }, [storeGet])

  return (
    <div className="max-w-xl space-y-4 rounded-xl bg-card p-4">
      <h1 className="text-xl font-bold">Sucursal</h1>
      {store ? <StoreForm key={store.id} store={store} /> : hasError
        ? <Alert variant="destructive"><AlertDescription>{errorMessage}</AlertDescription></Alert>
        : <Spinner />}
    </div>
  )
}
