import { forwardRef, useState } from 'react';
import type{ MaintenanceRequest, MaintenanceFormInput } from '../../types/maintenanceTypes';
import MaintainRequestPopoverForm from './MaintainRequestPopoverForm';
import MaintenanceTable from './MaintenanceTable';

const MaintenanceSection = forwardRef<HTMLDivElement>((_, ref) => {
  const [maintenanceRequests, setMaintenanceRequests] = useState<MaintenanceRequest[]>([
    {
      requestNo: 'REQ001',
      date: '2025-10-20',
      description: 'Maintenance description here',
      status: 'For Progress',
    },
    {
      requestNo: 'REQ002',
      date: '2025-10-18',
      description: 'Another maintenance issue',
      status: 'Resolved',
    },
  ]);

  const [showForm, setShowForm] = useState(false);

  const handleFormSubmit = (data: MaintenanceFormInput) => {
    const newRequest: MaintenanceRequest = {
      requestNo: `REQ${(maintenanceRequests.length + 1).toString().padStart(3, '0')}`,
      date: data.date,
      description: data.description,
      status: 'Reading Request',
    };
    setMaintenanceRequests((prev) => [...prev, newRequest]);
    setShowForm(false);
  };

  return (
    <div className="rental-section" ref={ref}>
      <h2 className="section-title">Maintenance Request Section</h2>

      <button className="submit-btn" onClick={() => setShowForm(true)}>
        Submit New Request
      </button>

      <MaintainRequestPopoverForm
        visible={showForm}
        onClose={() => setShowForm(false)}
        onSubmit={handleFormSubmit}
      />

      <MaintenanceTable requests={maintenanceRequests} />
    </div>
  );
});

MaintenanceSection.displayName = 'MaintenanceSection';
export default MaintenanceSection;
