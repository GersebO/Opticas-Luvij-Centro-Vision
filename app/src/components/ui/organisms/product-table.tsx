import { Badge } from '@/components/ui/atoms/badge'
import { Button } from '@/components/ui/atoms/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/atoms/table'

export interface ProductRow {
  id: string
  name: string
  slug: string
  price: string
  sortOrder: number
  isActive: boolean
  imageCount: number
}

interface ProductTableProps {
  /** Filas */
  rows: ProductRow[]
  /** Editar una fila */
  onEdit: (id: string) => void
  /** Eliminar; sin él no se muestra el botón (rol sin permiso) */
  onRemove?: (id: string) => void
}

export function ProductTable({ rows, onEdit, onRemove }: ProductTableProps) {
  if (rows.length === 0) return <p className="text-muted-foreground">Todavía no hay productos.</p>
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Orden</TableHead><TableHead>Producto</TableHead><TableHead>Precio</TableHead>
          <TableHead>Fotos</TableHead><TableHead>Estado</TableHead><TableHead className="text-right">Acciones</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.id}>
            <TableCell>{row.sortOrder}</TableCell>
            <TableCell><span className="font-semibold">{row.name}</span><span className="block text-xs text-muted-foreground">{row.slug}</span></TableCell>
            <TableCell className="tabular-nums">{row.price}</TableCell>
            <TableCell>{row.imageCount}</TableCell>
            <TableCell><Badge variant={row.isActive ? 'default' : 'secondary'}>{row.isActive ? 'Visible' : 'Oculto'}</Badge></TableCell>
            <TableCell className="space-x-2 text-right">
              <Button variant="outline" size="sm" onClick={() => onEdit(row.id)} aria-label={`Editar ${row.name}`}>Editar</Button>
              {onRemove && <Button variant="destructive" size="sm" onClick={() => onRemove(row.id)} aria-label={`Eliminar ${row.name}`}>Eliminar</Button>}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
