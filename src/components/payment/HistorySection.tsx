import { forwardRef } from 'react';
import type{ Payment } from '../../types/paymentTypes';
import PaymentTable from './PaymentTable';

interface HistorySectionProps {
  payments: Payment[];
}

const HistorySection = forwardRef<HTMLDivElement, HistorySectionProps>(({ payments }, ref) => (
  <div className="rental-section" ref={ref}>
    <h2 className="section-title">Payment History</h2>
    <PaymentTable payments={payments} />
  </div>
));

export default HistorySection;
