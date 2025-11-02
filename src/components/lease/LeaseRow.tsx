import type { JSX } from "react";

interface LeaseRowProps {
  label: string;
  value: string | JSX.Element;
}

const LeaseRow = ({ label, value }: LeaseRowProps) => (
  <div className="lease-row">
    <span className="lease-label">{label}</span>
    <span className="lease-value">{value}</span>
  </div>
);

export default LeaseRow;
