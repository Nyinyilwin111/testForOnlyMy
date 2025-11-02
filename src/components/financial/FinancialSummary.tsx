import type { FinancialSummaryProps } from "../../types/FinancialSummary";
import '/src/assets/styles/RentalSpaceTab.css';

const FinancialSummary = ({ data }: FinancialSummaryProps) => {
  const { monthlyRent, paidAmount, unpaidAmount, nextPaymentDue } = data;

  return (
    <div className="rental-section top-section">
      <h2 className="section-title">Financial Summary</h2>
      <div className="financial-info">
        <div className="financial-item">
          Current Monthly Rent: <span className="financial-label">{monthlyRent.toLocaleString()} MMK</span>
        </div>

        <div className="financial-outstanding-item">
          <div className="out"><span className="outstanding">Outstanding Balance</span></div>
          <div className="stat">Paid amount: <span className="financial-paid">{paidAmount.toLocaleString()} MMK</span></div>
          <div className="stat">Unpaid amount: <span className="financial-unpaid">{unpaidAmount.toLocaleString()} MMK</span></div>
        </div>

        <div className="financial-item">
          Next Payment Due: <span className="financial-date">{nextPaymentDue}</span>
        </div>
      </div>
    </div>
  );
};

export default FinancialSummary;
