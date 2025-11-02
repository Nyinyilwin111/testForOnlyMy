import HistorySection from '../../components/payment/HistorySection';
import { defaultPayments } from '../../data/paymentData'; 
const PaymentHistoryPage = () => {
  return (
    <div className="payment-history-page">
      <HistorySection payments={defaultPayments} />
    </div>
  );
};

export default PaymentHistoryPage;