import type{ MaintenanceRequest } from '../../types/maintenanceTypes';
import MaintenanceRow from './MaintenanceRow';

interface MaintenanceTableProps {
  requests: MaintenanceRequest[];
}

const MaintenanceTable = ({ requests }: MaintenanceTableProps) => (
  <div className="requests-table">
    <div className="table-header">
      <div className="table-cell">Request No.</div>
      <div className="table-cell">Date</div>
      <div className="table-cell">Description</div>
      <div className="table-cell">Status</div>
    </div>

    {requests.map((req) => (
      <MaintenanceRow key={req.requestNo} request={req} />
    ))}
  </div>
);

export default MaintenanceTable;
