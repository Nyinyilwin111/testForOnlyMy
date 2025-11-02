import type{ MaintenanceRequest } from '../../types/maintenanceTypes';
import MaintenanceStatusTag from './MaintenanceStatusTag';

interface MaintenanceRowProps {
  request: MaintenanceRequest;
}

const MaintenanceRow = ({ request }: MaintenanceRowProps) => (
  <div className="table-row">
    <div className="table-cell">{request.requestNo}</div>
    <div className="table-cell">{request.date}</div>
    <div className="table-cell">{request.description}</div>
    <div className="table-cell">
      <MaintenanceStatusTag status={request.status} />
    </div>
  </div>
);

export default MaintenanceRow;
