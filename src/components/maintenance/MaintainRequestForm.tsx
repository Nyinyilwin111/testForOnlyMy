import { useState } from 'react';
import FormGroup from './FormGroup';
import FormActions from './FormActions';
import type{ MaintenanceFormData, PopoverFormProps } from '../../types/maintenanceTypes';

const MaintainRequestForm = ({ visible, onClose, onSubmit }: PopoverFormProps) => {
  const [formData, setFormData] = useState<MaintenanceFormData>({
    date: '',
    description: ''
  });

  if (!visible) return null;

  const resetForm = () => {
    setFormData({ date: '', description: '' });
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) handleCancel();
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    resetForm();
  };

  const handleCancel = () => {
    resetForm();
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="requestpopover-form">
        <form onSubmit={handleSubmit}>
          <h3 className="form-title">Submit Maintenance Request</h3>

          <FormGroup label="Date:">
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleInputChange}
              required
            />
          </FormGroup>

          <FormGroup label="Description:">
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
            />
          </FormGroup>

          <FormActions onSubmit={() => {}} onCancel={handleCancel} />
        </form>
      </div>
    </div>
  );
};

export default MaintainRequestForm;
