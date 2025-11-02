import { useRef, useState } from 'react';

const UploadProof = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  // const [uploadedImage, setUploadedImage] = useState<string | null>(null); // optional preview

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    if (!allowedTypes.includes(file.type)) {
      setErrorMessage('Only JPG, JPEG, or PNG files are allowed.');
      return;
    }

    // Validate size
    const maxSize = 2 * 1024 * 1024;
    if (file.size > maxSize) {
      setErrorMessage('File size must be less than 2MB.');
      return;
    }

    setErrorMessage(null);
    // const url = URL.createObjectURL(file);
    // setUploadedImage(url);
  };

  return (
    <div className="upload-section">
      <div className="qr-label">Upload Payment Proof</div>
      <button className="upload-btn" onClick={handleUploadClick}>
        Upload
      </button>
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />

      {errorMessage && <div className="error-text">{errorMessage}</div>}

    </div>
  );
};

export default UploadProof;
