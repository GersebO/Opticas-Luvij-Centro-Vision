// Refleja exactamente el jsonb de app.store_get
export interface Store {
  id: string;
  address: string;
  unit: string;
  mall: string;
  city: string;
  phone: string;
  whatsapp: string;
  schedule: string | null;
  instagramUrl: string | null;
  facebookUrl: string | null;
  createdAt: Date;
  updatedAt: Date | null;
}
