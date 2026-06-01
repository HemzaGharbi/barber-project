// src/lib/types.ts
export interface Service {
  id: string;
  name: string;
  points: number;
}

export interface Visit {
  id: string;
  clientName?: string;
  service: string;
  earnedPoints: number;
  totalPoints?: number;
}

export interface Client {
  id: string;
  name: string | null;
  qrCode: string;
  points: number;
  visits: {
    id: string;
    service: string;
    earnedPoints: number;
    date: string;
  }[];
  }

  export type BonusItem = {
  id: string;
  title: string;
  description?: string;
  imageUrl?: string;
  pointsRequired: number;
  createdAt: string;
};