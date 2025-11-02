import React from 'react';

interface FormGroupProps {
  label: string;
  children: React.ReactNode;
}

const FormGroup = ({ label, children }: FormGroupProps) => (
  <div className="form-group">
    <label>{label}</label>
    {children}
  </div>
);

export default FormGroup;
