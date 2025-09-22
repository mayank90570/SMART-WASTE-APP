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
  complaints: number;
};

export type OptimizedRoute = {
  dustbinId: string;
  latitude: number;
  longitude: number;
  fillPercentage: number;
}[];

export type Complaint = {
  id: string;
  dustbinId: string;
  complaint: string;
  status: 'Pending' | 'Resolved';
};
