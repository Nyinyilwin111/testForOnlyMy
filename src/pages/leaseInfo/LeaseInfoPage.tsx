import LeaseSection from '../../components/lease/LeaseSection';
import { defaultLeases } from '../../data/leaseData';

const LeaseInfoPage = () => {
  return (
    <div className="lease-info-page">
      <LeaseSection leases={defaultLeases} />
    </div>
  );
};

export default LeaseInfoPage;
