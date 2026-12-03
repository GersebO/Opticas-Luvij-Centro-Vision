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
    <Card>
      <CardHeader><CardTitle><h2>{title}</h2></CardTitle></CardHeader>
      <CardContent>
        {rows.length === 0 ? <p className="text-sm text-muted-foreground">Sin registros en el período.</p> : (
          <Table>
            <TableHeader><TableRow><TableHead className="capitalize">{title.replace('Por ', '')}</TableHead><TableHead className="text-right">WhatsApp</TableHead><TableHead className="text-right">Detalles</TableHead></TableRow></TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.key}><TableCell className="whitespace-normal">{row.label}</TableCell><TableCell className="text-right tabular-nums">{row.whatsappClicks}</TableCell><TableCell className="text-right tabular-nums">{row.detailOpens}</TableCell></TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  )
}

export function StatsSummary({ totals, byProduct, byDate }: StatsSummaryProps) {
  return (
    <div className="@container/stats space-y-4">
      <div className="grid grid-cols-2 gap-4">
        {[['Clics a WhatsApp', totals.whatsappClicks], ['Detalles abiertos', totals.detailOpens]].map(([label, value]) => (
          <Card key={label} className="text-center"><CardHeader><CardTitle className="text-sm text-muted-foreground">{label}</CardTitle></CardHeader><CardContent className="text-4xl font-extrabold tabular-nums">{value}</CardContent></Card>
        ))}
      </div>
      <div className="grid items-start gap-4 @3xl/stats:grid-cols-2">
        <CountTable title="Por producto" rows={byProduct} />
        <CountTable title="Por fecha" rows={byDate} />
      </div>
    </div>
  )
}
