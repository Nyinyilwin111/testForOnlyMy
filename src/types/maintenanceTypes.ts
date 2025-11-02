export interface MaintenanceFormData {
  date: string;
  description: string;
}

export interface PopoverFormProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (data: MaintenanceFormData) => void;
}

export interface MaintenanceRequest {
  requestNo: string;
  date: string;
  description: string;
  status: 'Reading Request' | 'For Progress' | 'Resolved';
}

export interface MaintenanceFormInput {
  date: string;
  description: string;
}
