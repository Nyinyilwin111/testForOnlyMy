interface FormActionsProps {
  onSubmit: () => void;
  onCancel: () => void;
}

const FormActions = ({ onSubmit, onCancel }: FormActionsProps) => (
  <div className="form-actions">
    <button type="submit" onClick={onSubmit}>
      Submit
    </button>
    <button type="button" onClick={onCancel}>
      Cancel
    </button>
  </div>
);

export default FormActions;
