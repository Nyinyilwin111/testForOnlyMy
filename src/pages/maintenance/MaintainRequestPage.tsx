import { useState } from 'react';
import type { MaintenanceFormData } from '../../types/maintenanceTypes';
import MaintainRequestPopoverForm from '../../components/maintenance/MaintainRequestPopoverForm';

const MaintainRequestPage = () => {
  const [visible, setVisible] = useState(false);

  const handleSubmit = (data: MaintenanceFormData) => {
    console.log('Submitted Maintenance Request:', data);
    setVisible(false);
  };

  return (
    <div className="maintain-request-page">
      <button onClick={() => setVisible(true)}>New Maintenance Request</button>

      <MaintainRequestPopoverForm
        visible={visible}
        onClose={() => setVisible(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default MaintainRequestPage;
