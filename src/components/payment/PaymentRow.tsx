import type{ Payment } from '../../types/paymentTypes';

interface PaymentRowProps {
  payment: Payment;
}

const PaymentRow = ({ payment }: PaymentRowProps) => (
  <div className={`table-row ${payment.status === 'Completed' ? 'completed' : 'pending'}`}>
    <div>{payment.paymentId}</div>
    <div>{payment.date}</div>
    <div>{payment.deposit}</div>
    <div>{payment.electricity}</div>
    <div>{payment.water}</div>
    <div>{payment.serviceCharges}</div>
    <div>{payment.otherCharges || 0}</div>
    <div>{payment.total}</div>
    <div className={payment.status === 'Completed' ? 'completed' : 'pending'}>
      {payment.status}
    </div>
  </div>
);

export default PaymentRow;
