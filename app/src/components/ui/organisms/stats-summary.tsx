import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/atoms/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/atoms/table'

export interface CountRow {
  key: string
  label: string
  whatsappClicks: number
  detailOpens: number
}

interface StatsSummaryProps {
  /** Totales del período */
  totals: { whatsappClicks: number; detailOpens: number }
  /** Detalle por producto */
  byProduct: CountRow[]
  /** Detalle por fecha */
  byDate: CountRow[]
}

function CountTable({ title, rows }: { title: string; rows: CountRow[] }) {
  return (
    <section className="space-y-2">
      <h2 className="font-semibold">{title}</h2>
      {rows.length === 0 ? <p className="text-sm text-muted-foreground">Sin registros en el período.</p> : (
        <Table>
          <TableHeader><TableRow><TableHead>{title.replace('Por ', '')}</TableHead><TableHead>Clics a WhatsApp</TableHead><TableHead>Detalles abiertos</TableHead></TableRow></TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.key}><TableCell className="capitalize">{row.label}</TableCell><TableCell>{row.whatsappClicks}</TableCell><TableCell>{row.detailOpens}</TableCell></TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </section>
  )
}

export function StatsSummary({ totals, byProduct, byDate }: StatsSummaryProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        {[['Clics a WhatsApp', totals.whatsappClicks], ['Detalles abiertos', totals.detailOpens]].map(([label, value]) => (
          <Card key={label}><CardHeader><CardTitle className="text-sm">{label}</CardTitle></CardHeader><CardContent className="text-3xl font-extrabold">{value}</CardContent></Card>
        ))}
      </div>
      <CountTable title="Por producto" rows={byProduct} />
      <CountTable title="Por fecha" rows={byDate} />
    </div>
  )
}
