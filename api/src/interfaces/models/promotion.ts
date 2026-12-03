// Refleja exactamente el jsonb de app.promotion_build
export interface Promotion {
  id: string;
  title: string;
  subtitle: string;
  conditions: string;
  price: number;
  startsAt: Date | null;
  endsAt: Date | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date | null;
}
