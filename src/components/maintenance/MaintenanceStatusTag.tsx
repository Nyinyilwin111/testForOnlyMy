import { getStatusClass } from "../../utils/status/getStatusClass";

interface StatusTagProps {
  status: string;
}

const MaintenanceStatusTag = ({ status }: StatusTagProps) => (
  <span className={`status-tag ${getStatusClass(status)}`}>{status}</span>
);

export default MaintenanceStatusTag;
