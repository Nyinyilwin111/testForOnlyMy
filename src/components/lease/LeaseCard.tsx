import type{ Lease } from '../../types/leaseTypes';
import LeaseRow from './LeaseRow';
import LeaseDetails from './LeaseDetails';

interface LeaseCardProps {
  lease: Lease;
}

const LeaseCard = ({ lease }: LeaseCardProps) => (
  <div className="lease-card">
    <LeaseRow
      label="Lease Start and End Date:"
      value={`${lease.startDate} — ${lease.endDate}`}
    />

    <LeaseDetails image={lease.leaseImage} pdfLink={lease.leasePdf} />

    <LeaseRow
      label="Renewal Status:"
      value={
        <span
          className={`status-badge ${
            lease.renewalStatus === 'Active'
              ? 'active'
              : lease.renewalStatus === 'Expired'
              ? 'expired'
              : 'pending'
          }`}
        >
          {lease.renewalStatus}
        </span>
      }
    />
  </div>
);

export default LeaseCard;
