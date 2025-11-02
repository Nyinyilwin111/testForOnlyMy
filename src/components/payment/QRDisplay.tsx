import QRImage from '../../assets/QR.jpg';

const QRDisplay = () => {
  return (
    <div className="qr-section">
      <div className="qr-label">MMQR Code</div>
      <img src={QRImage} alt="QR Code" className="qr-placeholder" />
    </div>
  );
};

export default QRDisplay;
