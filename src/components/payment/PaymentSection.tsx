import { forwardRef } from 'react';
import QRDisplay from './QRDisplay';
import UploadProof from './UploadProof';
import '/src/assets/styles/RentalSpaceTab.css';

const PaymentSection = forwardRef<HTMLDivElement>((_, ref) => {
  return (
    <div className="rental-section" ref={ref}>
      <h2 className="section-title">Payment and Billing Section</h2>

      <div className="payment-section">
        <QRDisplay />
        <UploadProof />
      </div>
    </div>
  );
});

PaymentSection.displayName = 'PaymentSection';

export default PaymentSection;
