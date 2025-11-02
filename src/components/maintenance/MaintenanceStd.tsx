import { useState } from "react";
import type{ Status } from "../../types/MaintenanceStdType.ts";
import { statuses } from "../../data/maintenanceStdData.ts";
import '../../assets/styles/RentalSpaceTab.css';

const MaintenanceStd = () => {
  const [activeStatus, setActiveStatus] = useState<Status | null>(null);

  const handleClick = (status: Status) => {
    setActiveStatus(activeStatus === status ? null : status);
  };

  return (
    <div className="rental-section top-section">
      <h2 className="section-title">Maintenance Std</h2>
      <div className="maintenance-status-vertical">
        {statuses.map((status) => (
        <div key={status.label} className="status-wrapper">
            <button
            className="status-badge"
            style={{ backgroundColor: status.color }}
            onClick={() => handleClick(status)}
            >
            {status.label} - {status.requests.length}
            </button>

            {activeStatus === status && (
            <div className="popover">
                <table className="popover-table">
                <thead>
                    <tr>
                    <th>Request No.</th>
                    <th>Description</th>
                    <th>Date</th>
                    </tr>
                </thead>
                <tbody>
                    {status.requests.map((req) => (
                    <tr key={req.number}>
                        <td>{req.number}</td>
                        <td>{req.description}</td>
                        <td>{req.date}</td>
                    </tr>
                    ))}
                </tbody>
                </table>
            </div>
            )}
        </div>
        ))}
      </div>
    </div>
  );
};

export default MaintenanceStd;
