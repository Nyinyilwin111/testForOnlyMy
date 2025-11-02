import type{ Payment } from '../types/paymentTypes';

export const defaultPayments: Payment[] = [
  {
    paymentId: 'PAY001',
    date: '2025-10-01',
    deposit: 500,
    electricity: 50,
    water: 30,
    serviceCharges: 20,
    otherCharges: 10,
    total: 610,
    status: 'Completed',
  },
  {
    paymentId: 'PAY002',
    date: '2025-10-15',
    deposit: 500,
    electricity: 60,
    water: 35,
    serviceCharges: 25,
    otherCharges: 0,
    total: 620,
    status: 'Completed',
  },
  {
    paymentId: 'PAY003',
    date: '2025-10-20',
    deposit: 500,
    electricity: 55,
    water: 40,
    serviceCharges: 30,
    otherCharges: 5,
    total: 630,
    status: 'Pending',
  },
];
