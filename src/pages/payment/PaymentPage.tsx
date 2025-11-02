import { useRef } from 'react';
import PaymentSection from '../../components/payment/PaymentSection';

const PaymentPage = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <div className="payment-page">
      <PaymentSection ref={sectionRef} />
    </div>
  );
};

export default PaymentPage;
