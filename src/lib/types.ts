import type { OptimizeRoutesOutput } from "@/ai/flows/optimize-garbage-collection-routes";

export type Dustbin = {
  id: string;
  street: string;
  location: {
    lat: number;
    lng: number;
  };
  fillLevel: number; // percentage
  lastCollection: string; // ISO date string
  waste: {
    wet: number; // percentage
    dry: number; // percentage
  };
};

export type OptimizedRoute = OptimizeRoutesOutput['optimizedRoute'];

export type Complaint = {
  id: string;
  dustbinId: string;
  complaint: string;
  status: 'Pending' | 'Resolved';
  isCurrentUser?: boolean;
};
