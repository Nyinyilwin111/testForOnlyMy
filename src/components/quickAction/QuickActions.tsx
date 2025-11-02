import { useState } from "react";
import MaintainRequestPopoverForm from "../maintenance/MaintainRequestPopoverForm";
import type { QuickActionsProps } from "../../types/quickAction";
import '/src/assets/styles/RentalSpaceTab.css';

const QuickActions = ({ onPayNow, onLease, onHistory }: QuickActionsProps) => {
  const [active, setActive] = useState<string>("");
  const [showRequestPopover, setShowRequestPopover] = useState(false);

  const handleClick = (action: string, callback?: () => void) => {
    setActive(action);

    if (action === "maintenance") {
      setShowRequestPopover(true);
    } else {
      setShowRequestPopover(false);
      callback && callback();
    }
  };

  return (
    <div className="quickActionsSection">
      <h2 className="sectionTitle">Quick Actions Menu</h2>
      <div className="quickActionsGrid">
        <button
          className={`action-btn ${active === "pay" ? "active" : ""}`}
          onClick={() => handleClick("pay", onPayNow)}
        >
          Pay Now
        </button>
        <button
          className={`action-btn ${active === "maintenance" ? "active" : ""}`}
          onClick={() => handleClick("maintenance")}
        >
          Request Maintenance
        </button>
        <button
          className={`action-btn ${active === "lease" ? "active" : ""}`}
          onClick={() => handleClick("lease", onLease)}
        >
          View Lease
        </button>
        <button
          className={`action-btn ${active === "history" ? "active" : ""}`}
          onClick={() => handleClick("history", onHistory)}
        >
          Payment History
        </button>
      </div>

      <MaintainRequestPopoverForm
        visible={showRequestPopover}
        onClose={() => setShowRequestPopover(false)}
        onSubmit={(data) => {
          console.log("Maintenance request submitted:", data);
          setShowRequestPopover(false);
        }}
      />
    </div>
  );
};

export default QuickActions;
