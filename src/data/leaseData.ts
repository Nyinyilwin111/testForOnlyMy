import type{ Lease } from '../types/leaseTypes';
import LeaseImage from '../assets/contractt.jpg';

export const defaultLeases: Lease[] = [
  {
    id: 1,
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    leaseImage: LeaseImage,
    leasePdf: '/docs/lease1.pdf',
    renewalStatus: 'Active',
  },
  {
    id: 2,
    startDate: '2023-01-01',
    endDate: '2023-12-31',
    leaseImage: LeaseImage,
    leasePdf: '/docs/lease2.pdf',
    renewalStatus: 'Expired',
  },
];
