import { Alert, AlertDescription } from '@/components/ui/atoms/alert'
import { Button } from '@/components/ui/atoms/button'
import { Checkbox } from '@/components/ui/atoms/checkbox'
import { Input } from '@/components/ui/atoms/input'
import { Label } from '@/components/ui/atoms/label'
import { Textarea } from '@/components/ui/atoms/textarea'
import { FormField } from '@/components/ui/molecules/form-field'

export interface FieldConfig {
  name: string
  label: string
  type?: 'text' | 'number' | 'textarea' | 'checkbox' | 'datetime-local'
  hint?: string
}

export type FormValues = Record<string, string | boolean>

interface EntityFormProps {
  /** Campos en orden */
  fields: FieldConfig[]
  /** Valores actuales */
  values: FormValues
  /** Errores por campo */
  errors: Record<string, string>
  /** Error general */
  errorMessage?: string
  /** Aviso de éxito */
  successMessage?: string
  /** Guardando */
  isLoading?: boolean
  /** Cambio de un campo */
  onChange: (name: string, value: string | boolean) => void
  /** Envío */
  onSubmit: () => void
  /** Cancelar; sin él no se muestra el botón */
  onCancel?: () => void
}

/** Formulario de varios campos: el mismo para productos, promoción y sucursal. */
export function EntityForm({ fields, values, errors, errorMessage, successMessage, isLoading, onChange, onSubmit, onCancel }: EntityFormProps) {
  return (
    <form noValidate className="space-y-4" onSubmit={(e) => { e.preventDefault(); onSubmit() }}>
      {fields.map(({ name, label, type = 'text', hint }) =>
        type === 'checkbox' ? (
          <div key={name} className="flex items-center gap-2">
            <Checkbox id={name} checked={values[name] === true} onCheckedChange={(checked) => onChange(name, checked === true)} />
            <Label htmlFor={name}>{label}</Label>
          </div>
        ) : (
          <FormField key={name} id={name} label={label} hint={hint} error={errors[name]}>
            {type === 'textarea' ? (
              <Textarea id={name} value={String(values[name] ?? '')} onChange={(e) => onChange(name, e.target.value)} />
            ) : (
              <Input id={name} type={type} inputMode={type === 'number' ? 'numeric' : undefined} value={String(values[name] ?? '')} onChange={(e) => onChange(name, e.target.value)} />
            )}
          </FormField>
        ),
      )}
      {errorMessage && <Alert variant="destructive"><AlertDescription>{errorMessage}</AlertDescription></Alert>}
      {successMessage && <Alert><AlertDescription>{successMessage}</AlertDescription></Alert>}
      <div className="flex gap-2">
        <Button type="submit" disabled={isLoading}>{isLoading ? 'Guardando...' : 'Guardar'}</Button>
        {onCancel && <Button type="button" variant="outline" onClick={onCancel}>Cancelar</Button>}
      </div>
    </form>
  )
}
