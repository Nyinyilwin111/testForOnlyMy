export interface Lease {
  id: number;
  startDate: string;
  endDate: string;
  leaseImage: string;
  leasePdf: string;
  renewalStatus: 'Active' | 'Expired' | 'Pending';
}
