// Refleja el jsonb de app.event_get_summary (migrations/004_event.sql)
export interface EventCount {
  whatsappClicks: number;
  detailOpens: number;
}

export interface EventSummary extends EventCount {
  from: string;
  to: string;
  byProduct: (EventCount & { slug: string; name: string })[];
  byDate: (EventCount & { date: string })[];
}
