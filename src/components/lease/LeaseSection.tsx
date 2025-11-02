import { forwardRef } from 'react';
import type{ Lease } from '../../types/leaseTypes';
import LeaseCard from './LeaseCard';

interface LeaseSectionProps {
  leases: Lease[];
}

const LeaseSection = forwardRef<HTMLDivElement, LeaseSectionProps>(({ leases }, ref) => (
  <div ref={ref} className="lease-section">
    <h2 className="section-title">Lease Information Section</h2>
    <p className="section-subtitle">Current Lease Details</p>

    {leases.map((lease) => (
      <LeaseCard key={lease.id} lease={lease} />
    ))}
  </div>
));

LeaseSection.displayName = 'LeaseSection';
export default LeaseSection;
