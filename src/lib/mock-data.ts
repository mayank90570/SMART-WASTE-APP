import { addDays, subHours, formatISO } from 'date-fns';
import type { Dustbin, Complaint } from './types';

export const dustbins: Dustbin[] = [
  {
    id: 'DB-001',
    street: '123 Green St, Eco City',
    location: { lat: 34.052235, lng: -118.243683 },
    fillLevel: 85,
    lastCollection: formatISO(subHours(new Date(), 28)),
    waste: { wet: 60, dry: 40 },
  },
  {
    id: 'DB-002',
    street: '456 Oak Ave, Eco City',
    location: { lat: 34.053235, lng: -118.244683 },
    fillLevel: 45,
    lastCollection: formatISO(subHours(new Date(), 8)),
    waste: { wet: 50, dry: 50 },
  },
  {
    id: 'DB-003',
    street: '789 Pine Ln, Eco City',
    location: { lat: 34.051235, lng: -118.245683 },
    fillLevel: 92,
    lastCollection: formatISO(subHours(new Date(), 36)),
    waste: { wet: 70, dry: 30 },
  },
  {
    id: 'DB-004',
    street: '101 Maple Rd, Eco City',
    location: { lat: 34.054235, lng: -118.242683 },
    fillLevel: 20,
    lastCollection: formatISO(subHours(new Date(), 2)),
    waste: { wet: 30, dry: 70 },
  },
  {
    id: 'DB-005',
    street: '212 Birch Blvd, Eco City',
    location: { lat: 34.055235, lng: -118.246683 },
    fillLevel: 75,
    lastCollection: formatISO(subHours(new Date(), 20)),
    waste: { wet: 55, dry: 45 },
  },
  {
    id: 'DB-006',
    street: '33 Cedar Dr, Eco City',
    location: { lat: 34.056235, lng: -118.241683 },
    fillLevel: 60,
    lastCollection: formatISO(subHours(new Date(), 12)),
    waste: { wet: 40, dry: 60 },
  },
  {
    id: 'DB-007',
    street: '555 Elm St, Eco City',
    location: { lat: 34.050235, lng: -118.240683 },
    fillLevel: 98,
    lastCollection: formatISO(subHours(new Date(), 48)),
    waste: { wet: 80, dry: 20 },
  },
  {
    id: 'DB-008',
    street: '777 Willow Way, Eco City',
    location: { lat: 34.057235, lng: -118.248683 },
    fillLevel: 30,
    lastCollection: formatISO(subHours(new Date(), 4)),
    waste: { wet: 20, dry: 80 },
  },
  {
    id: 'DB-009',
    street: '888 Spruce St, Metro Area',
    location: { lat: 34.06, lng: -118.25 },
    fillLevel: 78,
    lastCollection: formatISO(subHours(new Date(), 22)),
    waste: { wet: 65, dry: 35 },
  },
  {
    id: 'DB-010',
    street: '999 Redwood Ave, Metro Area',
    location: { lat: 34.048, lng: -118.248 },
    fillLevel: 55,
    lastCollection: formatISO(subHours(new Date(), 10)),
    waste: { wet: 45, dry: 55 },
  },
  {
    id: 'DB-011',
    street: '111 Sequoia Ln, Suburbia',
    location: { lat: 34.045, lng: -118.235 },
    fillLevel: 88,
    lastCollection: formatISO(subHours(new Date(), 30)),
    waste: { wet: 70, dry: 30 },
  },
  {
    id: 'DB-012',
    street: '222 Cypress Rd, Suburbia',
    location: { lat: 34.058, lng: -118.238 },
    fillLevel: 15,
    lastCollection: formatISO(subHours(new Date(), 3)),
    waste: { wet: 25, dry: 75 },
  }
];

export const leaderboardData = [
  { rank: 1, household: 'The Greens', points: 100, avatarId: 'user-avatar-1' },
  { rank: 1, household: 'Eco Warriors', points: 100, avatarId: 'user-avatar-2' },
  { rank: 1, household: 'Your Household', points: 100, avatarId: 'current-user-avatar' },
  { rank: 1, household: 'Recycle Rovers', points: 100, avatarId: 'user-avatar-3' },
  { rank: 1, household: 'Planet Protectors', points: 100, avatarId: 'user-avatar-4' },
];

export const analyticsData = {
    wasteComposition: [
        { name: 'Wet Waste', value: 4500 },
        { name: 'Dry Waste', value: 3200 },
    ],
    dailyCollection: Array.from({ length: 7 }, (_, i) => ({
        date: formatISO(addDays(new Date(), i - 6), { representation: 'date' }),
        'Waste Collected': Math.floor(Math.random() * 2000) + 1000,
    }))
};

export const currentUser = {
  name: 'Alex Doe',
  points: 100,
  scansToday: 0
};

export let complaintsData: Complaint[] = [
    { id: 'C-001', dustbinId: 'DB-001', complaint: 'Dustbin is overflowing since yesterday.', status: 'Pending' as 'Pending' | 'Resolved', isCurrentUser: true },
    { id: 'C-002', dustbinId: 'DB-003', complaint: 'The lid is broken.', status: 'Pending' as 'Pending' | 'Resolved', isCurrentUser: false },
    { id: 'C-003', dustbinId: 'DB-003', complaint: 'Smell is unbearable.', status: 'Resolved' as 'Pending' | 'Resolved', isCurrentUser: false },
    { id: 'C-004', dustbinId: 'DB-007', complaint: 'Needs immediate collection.', status: 'Pending' as 'Pending' | 'Resolved', isCurrentUser: false },
    { id: 'C-005', dustbinId: 'DB-007', complaint: 'Animals are scattering the waste.', status: 'Pending' as 'Pending' | 'Resolved', isCurrentUser: false },
    { id: 'C-006', dustbinId: 'DB-002', complaint: 'My previous complaint was resolved quickly. Thank you!', status: 'Resolved' as 'Pending' | 'Resolved', isCurrentUser: true },
    { id: 'C-007', dustbinId: 'DB-011', complaint: 'The sensor seems to be faulty, it always shows full.', status: 'Pending' as 'Pending' | 'Resolved', isCurrentUser: false },
];
