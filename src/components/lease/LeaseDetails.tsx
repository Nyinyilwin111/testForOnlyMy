interface LeaseDetailsProps {
  image: string;
  pdfLink: string;
}

const LeaseDetails = ({ image, pdfLink }: LeaseDetailsProps) => (
  <div className="lease-details">
    <img src={image} alt="Lease Document" className="lease-image" />
    <a href={pdfLink} download className="download-btn">
      Download PDF
    </a>
  </div>
);

export default LeaseDetails;
