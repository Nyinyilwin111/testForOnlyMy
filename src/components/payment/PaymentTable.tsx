import type{ Payment } from '../../types/paymentTypes';
import PaymentHeader from './PaymentHeader';
import PaymentRow from './PaymentRow';

interface PaymentTableProps {
  payments: Payment[];
}

const PaymentTable = ({ payments }: PaymentTableProps) => (
  <div className="history-table">
    <PaymentHeader />
    {payments.map((p) => (
      <PaymentRow key={p.paymentId} payment={p} />
    ))}
  </div>
);

export default PaymentTable;
