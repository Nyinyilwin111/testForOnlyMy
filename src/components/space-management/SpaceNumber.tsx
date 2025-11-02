import { spaces } from "../../data/spaceData";

const SpaceNumber = () => (
  <div className="rental-section top-section">
    <h2 className="section-title">Space Number</h2>
    {spaces.map((space) => (
      <div key={space.id} className="space-info">
        <div className="space-item">
          <span className="space-label">Space Number: {space.spaceNumber}</span>
        </div>
        <div className="space-item">
          <span className="space-text">Floor: {space.floor}</span>
        </div>
        <div className="space-item">
          <span className="space-text">Size: {space.size}</span>
        </div>
        <div className="space-item">
          <span className="space-text">Leave Status: </span>
          <span className={space.status === "Active" ? "status-active" : "status-inactive"}>
            {space.statusLabel}
          </span>
        </div>
      </div>
    ))}
  </div>
);
export default SpaceNumber;
